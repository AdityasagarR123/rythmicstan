import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { BookOpen, Target, Music, Award, Calendar, Star, TrendingUp, User, Mail, Edit } from 'lucide-react';
import { useFirebase } from '@/contexts/FirebaseContext';
import { useUserProfile, StudentProfile } from '@/hooks/useUserProfile';
import { useToast } from '@/hooks/use-toast';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { db } from '@/lib/firebase';
import { collection, documentId, getDocs, query, where } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

const StudentDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useFirebase();
  const { profile, loading } = useUserProfile();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);

  const studentProfile = profile as StudentProfile | null;

  // Enrolled courses state must be declared before any early returns
  const [enrolledCourseDocs, setEnrolledCourseDocs] = useState<any[]>([]);
  const [coursesLoading, setCoursesLoading] = useState(false);

  // Always register effect so hooks order is stable across renders
  useEffect(() => {
    const loadCourses = async () => {
      if (!studentProfile?.enrolledCourses || studentProfile.enrolledCourses.length === 0) {
        setEnrolledCourseDocs([]);
        return;
      }
      setCoursesLoading(true);
      try {
        const chunks: string[][] = [];
        for (let i = 0; i < studentProfile.enrolledCourses.length; i += 10) {
          chunks.push(studentProfile.enrolledCourses.slice(i, i + 10));
        }
        const results: any[] = [];
        for (const ids of chunks) {
          const q = query(collection(db, 'courses'), where(documentId(), 'in', ids));
          const snap = await getDocs(q);
          snap.forEach(d => results.push({ id: d.id, ...d.data() }));
        }
        setEnrolledCourseDocs(results);
      } finally {
        setCoursesLoading(false);
      }
    };
    loadCourses();
  }, [studentProfile?.enrolledCourses]);
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!studentProfile || studentProfile.role !== 'student') {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center px-4 py-8">
          <Card className="w-full max-w-md bg-card/60 backdrop-blur-md border-border/50">
            <CardHeader>
              <CardTitle>Access Denied</CardTitle>
              <CardDescription>This dashboard is only available for student accounts.</CardDescription>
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

  const overallProgress = 0;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 bg-gradient-to-br from-background via-background/95 to-background p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex justify-between items-start">
            <div className="flex items-center space-x-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={user?.photoURL || undefined} />
                <AvatarFallback className="text-lg">
                  {studentProfile.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">{studentProfile.name}</h1>
                <p className="text-muted-foreground">Student Dashboard</p>
                <div className="flex items-center space-x-2 mt-1">
                  <Badge variant="default">Student</Badge>
                  <Badge variant="outline">{studentProfile.level || 'Beginner'}</Badge>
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

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5" />
                <span>Learning Progress</span>
              </CardTitle>
              <CardDescription>Your overall learning journey</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{overallProgress}%</div>
                  <p className="text-sm text-muted-foreground">Overall Progress</p>
                  <Progress value={overallProgress} className="mt-2" />
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{enrolledCourseDocs.length}</div>
                  <p className="text-sm text-muted-foreground">Enrolled Courses</p>
                </div>
                <div className="text-center"></div>
                <div className="text-center"></div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BookOpen className="w-5 h-5" />
                    <span>Enrolled Courses</span>
                  </CardTitle>
                  <CardDescription>Your current learning journey</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {coursesLoading ? (
                    <div className="text-center text-muted-foreground">Loading your courses...</div>
                  ) : enrolledCourseDocs.length === 0 ? (
                    <div className="text-center text-muted-foreground">No purchased courses yet.</div>
                  ) : (
                    enrolledCourseDocs.map((course) => (
                      <div key={course.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-semibold text-lg">{course.name || course.title}</h3>
                            <p className="text-sm text-muted-foreground">by {course.instructorName}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span className="text-sm font-medium">{course.rating || 0}</span>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Duration:</span>
                            <span className="ml-1 font-medium">{course.duration}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Price:</span>
                            <span className="ml-1 font-medium">${course.price}</span>
                          </div>
                        </div>
                        <div className="flex space-x-2 mt-4">
                          <Button size="sm" className="flex-1" onClick={() => navigate(`/course/${course.id}`)}>Continue Learning</Button>
                          <Button size="sm" variant="outline" onClick={() => navigate(`/course/${course.id}`)}>View Details</Button>
                        </div>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <User className="w-5 h-5" />
                    <span>About Student</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{studentProfile.email}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">
                        Member since {studentProfile.createdAt instanceof Date ? studentProfile.createdAt.toLocaleDateString() : new Date(studentProfile.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Award className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Level: {studentProfile.level || 'Beginner'}</span>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-medium mb-2 flex items-center space-x-2">
                      <Music className="w-4 h-4" />
                      <span>Instruments</span>
                    </h4>
                    <div className="flex flex-wrap gap-2"></div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-medium mb-2 flex items-center space-x-2">
                      <Target className="w-4 h-4" />
                      <span>Learning Goals</span>
                    </h4>
                    <div className="space-y-2"></div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Study Streak</span>
                    <Badge variant="outline">7 days</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Total Study Time</span>
                    <Badge variant="outline">24h 30m</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Certificates Earned</span>
                    <Badge variant="outline">2</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Practice Sessions</span>
                    <Badge variant="outline">15</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default StudentDashboard;
