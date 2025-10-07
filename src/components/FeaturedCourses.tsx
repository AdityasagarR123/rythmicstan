import { Button } from "@/components/ui/button";
import CourseCard from "./CourseCard";
import { ArrowRight } from "lucide-react";

const FeaturedCourses = () => {
  const courses = [
    {
      title: "Guitar Fundamentals for Beginners",
      description: "Start your guitar journey with proper technique, basic chords, and simple songs. Perfect for complete beginners.",
      level: "Beginner" as const,
      duration: "8 weeks",
      students: 2850,
      rating: 4.9,
      price: 99,
      image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400&h=225&fit=crop"
    },
    {
      title: "Intermediate Guitar Techniques",
      description: "Master advanced chords, fingerpicking, and lead guitar techniques to take your playing to the next level.",
      level: "Intermediate" as const,
      duration: "10 weeks",
      students: 1920,
      rating: 4.8,
      price: 149,
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=225&fit=crop"
    },
    {
      title: "Advanced Guitar Mastery",
      description: "Professional-level techniques including complex solos, advanced theory, and performance skills.",
      level: "Advanced" as const,
      duration: "12 weeks",
      students: 760,
      rating: 4.9,
      price: 199,
      image: "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=400&h=225&fit=crop"
    },
    
  ];

  return (
    <section id="featured-courses" className="py-16 bg-muted/30 scroll-mt-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured Courses
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our most popular courses designed by professional musicians to help you achieve your musical goals.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {courses.slice(0, 3).map((course, index) => (
            <CourseCard key={index} {...course} />
          ))}
        </div>
        
        <div className="text-center">
          <Button variant="outline" size="lg">
            View All Courses
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCourses;