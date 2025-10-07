import CourseCard from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const GuitarCourses = () => {
  const navigate = useNavigate();
  
  const guitarCourses = [
    {
      title: "Beginner Guitar Fundamentals",
      description: "Learn the basics of guitar playing, chords, and strumming patterns. Perfect for complete beginners.",
      duration: "8 weeks",
      level: "Beginner" as const,
      price: 99,
      image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=300&h=200&fit=crop",
      students: 1250,
      rating: 4.8
    },
    {
      title: "Intermediate Guitar Techniques",
      description: "Master advanced chords, fingerpicking, and lead guitar techniques.",
      duration: "10 weeks", 
      level: "Intermediate" as const,
      price: 149,
      image: "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=300&h=200&fit=crop",
      students: 950,
      rating: 4.9
    },
    {
      title: "Classical Guitar Mastery",
      description: "Deep dive into classical guitar repertoire and advanced techniques.",
      duration: "12 weeks",
      level: "Advanced" as const, 
      price: 199,
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=200&fit=crop",
      students: 480,
      rating: 4.7
    },
    {
      title: "Electric Guitar Rock",
      description: "Learn rock guitar riffs, solos, and effects. Master the electric guitar.",
      duration: "10 weeks",
      level: "Intermediate" as const,
      price: 159, 
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop",
      students: 720,
      rating: 4.8
    },
    {
      title: "Acoustic Fingerstyle",
      description: "Master the art of fingerstyle guitar playing with beautiful melodies.",
      duration: "8 weeks",
      level: "Intermediate" as const,
      price: 139,
      image: "https://images.unsplash.com/photo-1556449895-a33c9dba33dd?w=300&h=200&fit=crop", 
      students: 650,
      rating: 4.9
    },
    {
      title: "Jazz Guitar Fundamentals",
      description: "Learn jazz chords, progressions, and improvisation techniques.",
      duration: "12 weeks",
      level: "Advanced" as const,
      price: 189,
      image: "https://images.unsplash.com/photo-1511735111819-9a3f7709049c?w=300&h=200&fit=crop",
      students: 380,
      rating: 4.6
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-16">
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Button>
        </div>
        
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Guitar Courses
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Master the guitar with our comprehensive courses. From beginner basics to advanced techniques, 
            find the perfect course to elevate your guitar playing skills.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {guitarCourses.map((course, index) => (
            <CourseCard key={index} {...course} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default GuitarCourses;