import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CourseVideosList from '@/components/CourseVideosList';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

class LocalErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean; msg?: string }> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(err: any) {
    return { hasError: true, msg: String(err?.message || err) };
  }
  componentDidCatch() {}
  render() {
    if (this.state.hasError) {
      return (
        <Card>
          <CardHeader>
            <CardTitle>Something went wrong</CardTitle>
            <CardDescription className="text-red-500 text-sm">{this.state.msg}</CardDescription>
          </CardHeader>
        </Card>
      );
    }
    return this.props.children as any;
  }
}

const CourseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  if (!id) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card>
          <CardHeader>
            <CardTitle>Course not found</CardTitle>
            <CardDescription>
              <Link to="/student-dashboard" className="text-primary underline">Go back</Link>
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 bg-gradient-to-br from-background via-background/95 to-background p-6 pt-24">
        <div className="max-w-5xl mx-auto space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Course Videos</CardTitle>
              <CardDescription>Watch lessons for this course</CardDescription>
            </CardHeader>
            <CardContent>
              <LocalErrorBoundary>
                <CourseVideosList courseId={id} />
              </LocalErrorBoundary>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CourseDetail;


