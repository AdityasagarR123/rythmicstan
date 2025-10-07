import React from 'react';
import { db, storage } from '@/lib/firebase';
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp
} from 'firebase/firestore';
import {
  ref as storageRef,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject
} from 'firebase/storage';
import { useFirebase } from '@/contexts/FirebaseContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';

type ManageCourseVideosProps = {
  courseId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

type CourseVideo = {
  id: string;
  title: string;
  description?: string;
  type: 'upload' | 'youtube';
  videoUrl: string;
  youtubeId?: string;
  instructorId: string;
  createdAt?: any;
};

function extractYouTubeId(input: string): string | null {
  try {
    // Supports full URLs and short IDs
    const patterns = [
      /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/,
      /^([A-Za-z0-9_-]{11})$/
    ];
    for (const p of patterns) {
      const m = input.match(p);
      if (m && m[1]) return m[1];
    }
    const url = new URL(input);
    const idFromQuery = url.searchParams.get('v');
    if (idFromQuery && idFromQuery.length === 11) return idFromQuery;
    return null;
  } catch {
    return null;
  }
}

const ManageCourseVideos: React.FC<ManageCourseVideosProps> = ({ courseId, open, onOpenChange }) => {
  const { user } = useFirebase();
  const { toast } = useToast();
  const [videos, setVideos] = React.useState<CourseVideo[]>([]);
  const [loadingList, setLoadingList] = React.useState(true);
  const [tab, setTab] = React.useState<'upload' | 'youtube'>('upload');
  const [title, setTitle] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [file, setFile] = React.useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = React.useState<number>(0);
  const [ytInput, setYtInput] = React.useState('');
  const [previewVideo, setPreviewVideo] = React.useState<CourseVideo | null>(null);

  React.useEffect(() => {
    if (!open) return;
    setLoadingList(true);
    const q = query(collection(db, 'courses', courseId, 'videos'), orderBy('createdAt', 'asc'));
    const unsub = onSnapshot(q, (snap) => {
      const list: CourseVideo[] = snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) }));
      setVideos(list);
      setLoadingList(false);
    });
    return () => unsub();
  }, [courseId, open]);

  async function handleUpload() {
    if (!user) return;
    if (!file || !title) {
      toast({ title: 'Missing fields', description: 'Select a file and enter a title', variant: 'destructive' });
      return;
    }
    try {
      const filePath = `courses/${courseId}/videos/${Date.now()}_${file.name}`;
      const ref = storageRef(storage, filePath);
      const task = uploadBytesResumable(ref, file);
      await new Promise<void>((resolve, reject) => {
        task.on('state_changed', (snapshot) => {
          const pct = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
          setUploadProgress(pct);
        }, reject, () => resolve());
      });
      const url = await getDownloadURL(ref);
      await addDoc(collection(db, 'courses', courseId, 'videos'), {
        title,
        description: description || '',
        type: 'upload',
        videoUrl: url,
        storagePath: filePath,
        instructorId: user.uid,
        createdAt: serverTimestamp(),
      });
      setTitle('');
      setDescription('');
      setFile(null);
      setUploadProgress(0);
      toast({ title: 'Uploaded', description: 'Video added to course' });
    } catch (e: any) {
      toast({ title: 'Upload failed', description: e?.message || 'Try again', variant: 'destructive' });
    }
  }

  async function handleAddYouTube() {
    if (!user) return;
    const id = extractYouTubeId(ytInput.trim());
    if (!id || !title) {
      toast({ title: 'Invalid input', description: 'Provide title and a valid YouTube link/ID', variant: 'destructive' });
      return;
    }
    const embedUrl = `https://www.youtube-nocookie.com/embed/${id}?modestbranding=1&rel=0&controls=1&playsinline=1`;
    try {
      await addDoc(collection(db, 'courses', courseId, 'videos'), {
        title,
        description: description || '',
        type: 'youtube',
        videoUrl: embedUrl,
        youtubeId: id,
        instructorId: user?.uid,
        createdAt: serverTimestamp(),
      });
      setTitle('');
      setDescription('');
      setYtInput('');
      toast({ title: 'Added', description: 'YouTube video added' });
    } catch (e: any) {
      toast({ title: 'Failed to add video', description: e?.message || 'Try again', variant: 'destructive' });
    }
  }

  async function handleDelete(v: CourseVideo) {
    try {
      await deleteDoc(doc(db, 'courses', courseId, 'videos', v.id));
      if ((v as any).storagePath) {
        try {
          await deleteObject(storageRef(storage, (v as any).storagePath));
        } catch {
        }
      }
      toast({ title: 'Deleted', description: 'Video removed' });
    } catch (e: any) {
      toast({ title: 'Delete failed', description: e?.message || 'Try again', variant: 'destructive' });
    }
  }

  async function handleInlineEdit(v: CourseVideo, updates: Partial<Pick<CourseVideo, 'title' | 'description'>>) {
    try {
      await updateDoc(doc(db, 'courses', courseId, 'videos', v.id), updates as any);
      toast({ title: 'Saved', description: 'Video updated' });
    } catch (e: any) {
      toast({ title: 'Update failed', description: e?.message || 'Try again', variant: 'destructive' });
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card/95 backdrop-blur-md border-border/50 max-w-3xl">
        <DialogHeader>
          <DialogTitle>Manage Videos</DialogTitle>
        </DialogHeader>
        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Add New Video</CardTitle>
              <CardDescription>Upload a file or link a YouTube Unlisted video</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Button variant={tab === 'upload' ? 'default' : 'outline'} size="sm" onClick={() => setTab('upload')}>Upload</Button>
                <Button variant={tab === 'youtube' ? 'default' : 'outline'} size="sm" onClick={() => setTab('youtube')}>YouTube Link</Button>
              </div>

              <div className="grid gap-3">
                <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
                <Textarea placeholder="Description (optional)" value={description} onChange={(e) => setDescription(e.target.value)} />
                {tab === 'upload' ? (
                  <div className="grid gap-2">
                    <Input type="file" accept="video/*" onChange={(e) => setFile(e.target.files?.[0] || null)} />
                    {uploadProgress > 0 && (
                      <Progress value={uploadProgress} />
                    )}
                    <div className="flex justify-end">
                      <Button onClick={handleUpload} disabled={!file || !title}>Upload</Button>
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-2">
                    <Input placeholder="YouTube URL or ID" value={ytInput} onChange={(e) => setYtInput(e.target.value)} />
                    <div className="flex justify-end">
                      <Button onClick={handleAddYouTube} disabled={!ytInput || !title}>Add YouTube</Button>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Existing Videos</CardTitle>
              <CardDescription>Preview, edit, or delete</CardDescription>
            </CardHeader>
            <CardContent>
              {loadingList ? (
                <div className="text-sm text-muted-foreground">Loading…</div>
              ) : videos.length === 0 ? (
                <div className="text-sm text-muted-foreground">No videos yet</div>
              ) : (
                <div className="space-y-3">
                  {videos.map((v) => (
                    <div key={v.id} className="p-3 border rounded-md grid gap-2">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex-1">
                          <Input
                            value={v.title}
                            onChange={(e) => handleInlineEdit(v, { title: e.target.value })}
                          />
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => setPreviewVideo(v)}>Preview</Button>
                          <Button size="sm" variant="destructive" onClick={() => handleDelete(v)}>Delete</Button>
                        </div>
                      </div>
                      <Textarea
                        value={v.description || ''}
                        onChange={(e) => handleInlineEdit(v, { description: e.target.value })}
                      />
                      <div className="text-xs text-muted-foreground">Type: {v.type}</div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <Dialog open={!!previewVideo} onOpenChange={(o) => !o && setPreviewVideo(null)}>
          <DialogContent className="bg-card/95 backdrop-blur-md border-border/50 max-w-3xl">
            <DialogHeader>
              <DialogTitle>Preview: {previewVideo?.title}</DialogTitle>
            </DialogHeader>
            <div className="w-full" style={{ aspectRatio: '16 / 9' }}>
              {previewVideo?.type === 'youtube' ? (
                <iframe
                  src={(previewVideo?.videoUrl as string) || ''}
                  title="Preview"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  frameBorder={0}
                  style={{ width: '100%', height: '100%', borderRadius: 8 }}
                />
              ) : (
                <video controls style={{ width: '100%', height: '100%', borderRadius: 8 }}>
                  <source src={previewVideo?.videoUrl} />
                </video>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </DialogContent>
    </Dialog>
  );
};

export default ManageCourseVideos;


