import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { 
  BookOpen, 
  Users, 
  Star, 
  TrendingUp, 
  Calendar, 
  Clock, 
  Edit,
  Plus,
  BarChart3,
  MessageSquare,
  Award
} from 'lucide-react';
import { useFirebase } from '@/contexts/FirebaseContext';
import { useUserProfile, InstructorProfile } from '@/hooks/useUserProfile';
import { useToast } from '@/hooks/use-toast';
import { useFirestore, useCollection } from '@/hooks/useFirestore';
import { where, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ManageCourseVideos from '@/components/ManageCourseVideos';

const InstructorDashboard: React.FC = () => {
  const { user } = useFirebase();
  const { profile, loading } = useUserProfile();
  const { toast } = useToast();
  const { addDocument } = useFirestore();
  const [isEditing, setIsEditing] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isGenerateOpen, setIsGenerateOpen] = useState(false);
  const [generatingForCourse, setGeneratingForCourse] = useState<any | null>(null);
  const [manageVideosForCourse, setManageVideosForCourse] = useState<any | null>(null);
  const [generatedCode, setGeneratedCode] = useState('');
  const [generating, setGenerating] = useState(false);
  const [courseName, setCourseName] = useState('');
  const [courseDuration, setCourseDuration] = useState('');
  const [courseDescription, setCourseDescription] = useState('');
  const [coursePrice, setCoursePrice] = useState('');
  const [courseInstructorName, setCourseInstructorName] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const instructorProfile = profile as InstructorProfile | null;

  const { data: myCourses = [], loading: coursesLoading } = useCollection(
    'courses',
    user ? [where('instructorId', '==', user.uid)] : []
  );



  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!instructorProfile || instructorProfile.role !== 'instructor') {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center px-4 py-8">
          <Card className="w-full max-w-md bg-card/60 backdrop-blur-md border-border/50">
            <CardHeader>
              <CardTitle>Access Denied</CardTitle>
              <CardDescription>This dashboard is only available for instructor accounts.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => window.location.href = '/'} className="w-full">Go Home</Button>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  // Mock data for demonstration
  const mockStats = {
    totalStudents: instructorProfile.totalStudents || 24,
    averageRating: instructorProfile.rating || 4.8,
    totalCourses: myCourses.length,
    totalEarnings: 2400,
    monthlyStudents: 8,
    completionRate: 85
  };

  const mockRecentStudents = [
    { id: '1', name: 'Sarah Johnson', email: 'sarah@example.com', enrolledDate: '2 days ago', course: 'Guitar Fundamentals' },
    { id: '2', name: 'Mike Chen', email: 'mike@example.com', enrolledDate: '1 week ago', course: 'Piano Basics' },
    { id: '3', name: 'Emma Davis', email: 'emma@example.com', enrolledDate: '2 weeks ago', course: 'Music Theory' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 bg-gradient-to-br from-background via-background/95 to-background p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div className="flex items-center space-x-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={user?.photoURL || undefined} />
                <AvatarFallback className="text-lg">
                  {instructorProfile.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  {instructorProfile.name}
                </h1>
                <p className="text-muted-foreground">Instructor Dashboard</p>
                <div className="flex items-center space-x-2 mt-1">
                  <Badge variant="secondary">Instructor</Badge>
                  <Badge variant="outline">{instructorProfile.experience || 0} years experience</Badge>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={() => setIsEditing(!isEditing)}>
                <Edit className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            </div>
          </div>

          {/* Stats Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5" />
                <span>Teaching Statistics</span>
              </CardTitle>
              <CardDescription>Your teaching performance overview</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{mockStats.totalStudents}</div>
                  <p className="text-sm text-muted-foreground">Total Students</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{mockStats.averageRating}</div>
                  <p className="text-sm text-muted-foreground">Average Rating</p>
                  <div className="flex justify-center mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < Math.floor(mockStats.averageRating) ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} 
                      />
                    ))}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{mockStats.totalCourses}</div>
                  <p className="text-sm text-muted-foreground">Active Courses</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">${mockStats.totalEarnings}</div>
                  <p className="text-sm text-muted-foreground">Total Earnings</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* My Courses */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle className="flex items-center space-x-2">
                        <BookOpen className="w-5 h-5" />
                        <span>My Courses</span>
                      </CardTitle>
                      <CardDescription>Manage your teaching courses</CardDescription>
                    </div>
                    <Button onClick={() => setIsCreateOpen(true)} size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Create Course
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {coursesLoading ? (
                    <div className="text-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                      <p className="text-muted-foreground mt-2">Loading courses...</p>
                    </div>
                  ) : myCourses.length > 0 ? (
                    myCourses.map((course: any) => (
                      <div key={course.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-semibold text-lg">{course.name}</h3>
                            <p className="text-sm text-muted-foreground">{course.duration} • ${course.price}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline">{course.instructorName}</Badge>
                          </div>
                        </div>
                        
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                          {course.description}
                        </p>

                        <div className="flex justify-between items-center">
                          <div className="text-sm text-muted-foreground">
                            Created: {course.createdAt instanceof Date 
                              ? course.createdAt.toLocaleDateString()
                              : new Date(course.createdAt).toLocaleDateString()
                            }
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">Edit</Button>
                            <Button size="sm">View Students</Button>
                      <Button size="sm" variant="secondary" onClick={() => { setGeneratingForCourse(course); setIsGenerateOpen(true); }}>Generate Code</Button>
                            <Button size="sm" variant="outline" onClick={() => setManageVideosForCourse(course)}>Manage Videos</Button>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">No courses yet</h3>
                      <p className="text-muted-foreground mb-4">Create your first course to start teaching</p>
                      <Button onClick={() => setIsCreateOpen(true)}>
                        <Plus className="w-4 h-4 mr-2" />
                        Create Your First Course
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Instructor Information */}
            <div className="space-y-6">
              {/* About Instructor */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Award className="w-5 h-5" />
                    <span>About Instructor</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">
                        Member since {instructorProfile.createdAt instanceof Date 
                          ? instructorProfile.createdAt.toLocaleDateString()
                          : new Date(instructorProfile.createdAt).toLocaleDateString()
                        }
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">
                        {instructorProfile.experience || 0} years of experience
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">
                        {instructorProfile.totalStudents || 0} students taught
                      </span>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-medium mb-2 flex items-center space-x-2">
                      <BookOpen className="w-4 h-4" />
                      <span>Specializations</span>
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {instructorProfile.specializations && instructorProfile.specializations.length > 0 ? (
                        instructorProfile.specializations.map((spec, index) => (
                          <Badge key={index} variant="secondary">
                            {spec}
                          </Badge>
                        ))
                      ) : (
                        <p className="text-sm text-muted-foreground">No specializations added yet</p>
                      )}
                    </div>
                  </div>

                  {instructorProfile.bio && (
                    <>
                      <Separator />
                      <div>
                        <h4 className="font-medium mb-2">Bio</h4>
                        <p className="text-sm text-muted-foreground">{instructorProfile.bio}</p>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>

              {/* Recent Students */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Students</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {mockRecentStudents.map((student) => (
                    <div key={student.id} className="flex items-center space-x-3 p-2 rounded hover:bg-muted/50">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{student.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{student.course}</p>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {student.enrolledDate}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    View Messages
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Analytics
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Users className="w-4 h-4 mr-2" />
                    Manage Students
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Create Course Dialog */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className="bg-card/95 backdrop-blur-md border-border/50">
          <DialogHeader>
            <DialogTitle>Create a New Course</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Course Name</label>
              <Input value={courseName} onChange={(e) => setCourseName(e.target.value)} placeholder="e.g., Guitar for Beginners" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Course Duration</label>
              <Input value={courseDuration} onChange={(e) => setCourseDuration(e.target.value)} placeholder="e.g., 8 weeks" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Course Price</label>
              <Input type="number" min="0" value={coursePrice} onChange={(e) => setCoursePrice(e.target.value)} placeholder="e.g., 199" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Course Description</label>
              <Textarea value={courseDescription} onChange={(e) => setCourseDescription(e.target.value)} placeholder="Brief summary of what students will learn" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Course Instructor Name</label>
              <Input value={courseInstructorName} onChange={(e) => setCourseInstructorName(e.target.value)} placeholder="Your name" />
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setIsCreateOpen(false)} disabled={submitting}>Cancel</Button>
            <Button
              onClick={async () => {
                if (!user) return;
                if (!courseName || !courseDuration || !coursePrice || !courseDescription || !courseInstructorName) {
                  toast({ title: 'Missing fields', description: 'Please fill in all the fields.', variant: 'destructive' });
                  return;
                }
                try {
                  setSubmitting(true);
                  const now = new Date();
                  const courseId = await addDocument('courses', {
                    name: courseName,
                    duration: courseDuration,
                    price: Number(coursePrice),
                    description: courseDescription,
                    instructorName: courseInstructorName,
                    instructorId: user.uid,
                    createdAt: now,
                    updatedAt: now,
                  });

                  toast({ title: 'Course created', description: `Course ID: ${courseId}` });

                  setCourseName('');
                  setCourseDuration('');
                  setCoursePrice('');
                  setCourseDescription('');
                  setCourseInstructorName('');
                  setIsCreateOpen(false);
                } catch (err: any) {
                  toast({ title: 'Failed to create course', description: err.message || 'Please try again.', variant: 'destructive' });
                } finally {
                  setSubmitting(false);
                }
              }}
              disabled={submitting}
            >
              {submitting ? 'Creating...' : 'Create Course'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* Manage Videos Dialog */}
      {manageVideosForCourse && (
        <ManageCourseVideos
          courseId={manageVideosForCourse.id}
          open={!!manageVideosForCourse}
          onOpenChange={(o) => { if (!o) setManageVideosForCourse(null); }}
        />
      )}
      {/* Generate Purchase Code Dialog */}
      <Dialog open={isGenerateOpen} onOpenChange={(open) => { setIsGenerateOpen(open); if (!open) { setGeneratedCode(''); setGenerating(false); } }}>
        <DialogContent className="bg-card/95 backdrop-blur-md border-border/50">
          <DialogHeader>
            <DialogTitle>Generate Purchase Code</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="text-sm text-muted-foreground">
              Course: <span className="font-medium text-foreground">{generatingForCourse?.name}</span>
            </div>
            {generatedCode ? (
              <div className="p-3 rounded border bg-muted flex items-center justify-between">
                <span className="font-mono tracking-wider text-lg">{generatedCode}</span>
                <Button size="sm" variant="outline" onClick={() => navigator.clipboard.writeText(generatedCode)}>Copy</Button>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">A one-time code will be created for this course.</p>
            )}
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setIsGenerateOpen(false)} disabled={generating}>Close</Button>
            <Button
              onClick={async () => {
                if (!user || !generatingForCourse) return;
                try {
                  setGenerating(true);
                  const code = generateCode();
                  await setDoc(doc(db, 'purchaseCodes', code), {
                    courseId: generatingForCourse.id,
                    createdBy: user.uid,
                    isRedeemed: false,
                    createdAt: serverTimestamp(),
                  });
                  setGeneratedCode(code);
                  toast({ title: 'Code generated', description: 'Share this code with your student.' });
                } catch (err: any) {
                  toast({ title: 'Failed to generate code', description: err.message || 'Please try again.', variant: 'destructive' });
                } finally {
                  setGenerating(false);
                }
              }}
              disabled={generating}
            >
              {generating ? 'Generating...' : (generatedCode ? 'Generate Another' : 'Generate Code')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Footer />
    </div>
  );
};

function generateCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 8; i++) {
    out += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return out;
}

export default InstructorDashboard;
