import React from 'react';
import { PlayCircle } from 'lucide-react';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useFirebase } from '@/contexts/FirebaseContext';
import { doc, getDoc } from 'firebase/firestore';

type CourseVideosListProps = {
  courseId: string;
};

type CourseVideo = {
  id: string;
  title: string;
  description?: string;
  type: 'upload' | 'youtube';
  videoUrl: string;
};

async function checkEnrollment(courseId: string, userId: string): Promise<boolean> {
  // First check student's profile array (doesn't depend on enrollment doc permissions)
  try {
    const studentDoc = await getDoc(doc(db, 'students', userId));
    const data = studentDoc.exists() ? (studentDoc.data() as any) : null;
    if (data && Array.isArray(data.enrolledCourses) && data.enrolledCourses.includes(courseId)) {
      return true;
    }
  } catch {
    // ignore and fallback to enrollment doc
  }
  // Fallback: explicit enrollment document; guard against permission errors
  try {
    const docId = `${courseId}_${userId}`;
    const enrollmentDoc = await getDoc(doc(db, 'enrollments', docId));
    if (enrollmentDoc.exists()) return true;
  } catch {
    // If we cannot read enrollments, treat as not enrolled
  }
  return false;
}

export const CourseVideosList: React.FC<CourseVideosListProps> = ({ courseId }) => {
  const { user } = useFirebase();
  const [authorized, setAuthorized] = React.useState<boolean | null>(null);
  const [videos, setVideos] = React.useState<CourseVideo[]>([]);
  const [error, setError] = React.useState<string | null>(null);
  const [checkingTimeout, setCheckingTimeout] = React.useState<boolean>(false);
  // Hooks that must run on every render (avoid conditional returns before these)
  const [activeId, setActiveId] = React.useState<string | null>(null);

  React.useEffect(() => {
    let cancelled = false;
    // safety timeout so UI doesn't appear stuck forever
    const timeout = setTimeout(() => {
      if (!cancelled && authorized === null) setCheckingTimeout(true);
    }, 5000);
    async function run() {
      try {
        setError(null);
        if (!user) {
          setAuthorized(false);
          return;
        }
        const ok = await checkEnrollment(courseId, user.uid);
        if (!cancelled) setAuthorized(ok);
      } catch (e: any) {
        if (!cancelled) {
          setError(e?.message || 'Failed to verify access');
          setAuthorized(false);
        }
      }
    }
    run();
    return () => { cancelled = true; clearTimeout(timeout); };
  }, [courseId, user?.uid]);

  React.useEffect(() => {
    if (!authorized) return;
    const q = query(collection(db, 'courses', courseId, 'videos'), orderBy('createdAt', 'asc'));
    const unsub = onSnapshot(q, (snap) => {
      const list: CourseVideo[] = snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) }));
      setVideos(list);
    });
    return () => unsub();
  }, [authorized, courseId]);

  React.useEffect(() => {
    if (!activeId && videos.length > 0) setActiveId(videos[0].id);
  }, [activeId, videos]);

  const active = videos.find(x => x.id === activeId) || null;

  let body: React.ReactNode = null;
  if (authorized === null) {
    body = (
      <div className="space-y-2">
        <div>Checking access…</div>
        {checkingTimeout && (
          <div className="text-xs text-muted-foreground">
            Taking longer than usual. Please ensure you are logged in and enrolled. <button className="underline" onClick={() => window.location.reload()}>Retry</button>
          </div>
        )}
      </div>
    );
  } else if (error) {
    body = <div className="text-red-500">{error}</div>;
  } else if (!authorized) {
    body = <div>You must be enrolled to view course videos.</div>;
  } else {
    body = (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-8 space-y-3">
        {!active && (
          <div className="text-sm text-muted-foreground">No videos found for this course yet.</div>
        )}
        {active && (
          <div className="space-y-2">
            <div className="text-xl font-semibold">{active.title}</div>
            {active.description && <div className="text-sm text-muted-foreground">{active.description}</div>}
            <div className="w-full ring-1 ring-border/50 rounded-lg overflow-hidden" style={{ aspectRatio: '16 / 9', position: 'relative' }}>
              {active.type === 'youtube' ? (
                <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                  <iframe
                    src={`${active.videoUrl}${active.videoUrl.includes('origin=') ? '' : `&origin=${encodeURIComponent(window.location.origin)}`}${active.videoUrl.includes('iv_load_policy') ? '' : '&iv_load_policy=3'}${active.videoUrl.includes('disablekb') ? '' : '&disablekb=1'}`}
                    title={active.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    frameBorder={0}
                    referrerPolicy="no-referrer"
                    sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
                    style={{ width: '100%', height: '100%' }}
                    onContextMenu={(e) => e.preventDefault()}
                  />
                  {/* Intercept clicks in the top-right area to avoid YouTube "watch on YouTube/share" interactions */}
                  <div
                    aria-hidden
                    style={{ position: 'absolute', top: 0, right: 0, width: '25%', height: 48, pointerEvents: 'auto' }}
                    onClick={(e) => e.preventDefault()}
                    onMouseDown={(e) => e.preventDefault()}
                    onContextMenu={(e) => e.preventDefault()}
                  />
                  <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end', padding: 6 }}>
                    <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.75)', textShadow: '0 1px 2px rgba(0,0,0,0.6)' }}>
                      Course content • playback restricted
                    </div>
                  </div>
                </div>
              ) : (
                <video controls controlsList="nodownload" style={{ width: '100%', height: '100%' }}>
                  <source src={active.videoUrl} />
                </video>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="lg:col-span-4">
        <div className="rounded-lg border bg-card/60 backdrop-blur p-3 max-h-[65vh] overflow-auto space-y-2">
          <div className="text-sm font-medium px-1">Lessons</div>
          {videos.map((v, idx) => (
            <button
              key={v.id}
              className={`w-full text-left flex items-center gap-3 rounded-md px-2 py-2 hover:bg-muted ${activeId === v.id ? 'bg-muted' : ''}`}
              onClick={() => setActiveId(v.id)}
            >
              <PlayCircle className="h-4 w-4 text-primary" />
              <div className="flex-1">
                <div className="text-sm line-clamp-1">{idx + 1}. {v.title}</div>
                {v.description && <div className="text-xs text-muted-foreground line-clamp-1">{v.description}</div>}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
    );
  }

  return <>{body}</>;
};

export default CourseVideosList;


