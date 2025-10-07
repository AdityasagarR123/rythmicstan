import CourseCard from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ViolinCourses = () => {
  const navigate = useNavigate();
  
  const violinCourses = [
    {
      title: "Violin for Beginners",
      description: "Learn proper bow technique, posture, and basic violin fundamentals.",
      duration: "12 weeks",
      level: "Beginner" as const,
      price: 149,
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=200&fit=crop",
      students: 450,
      rating: 4.6
    },
    {
      title: "Classical Violin Techniques",
      description: "Master advanced bowing techniques and classical violin repertoire.",
      duration: "16 weeks",
      level: "Intermediate" as const,
      price: 199,
      image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=300&h=200&fit=crop",
      students: 320,
      rating: 4.8
    },
    {
      title: "Fiddle & Folk Traditions",
      description: "Explore folk music traditions and fiddle playing from around the world.",
      duration: "10 weeks",
      level: "Intermediate" as const,
      price: 169,
      image: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=300&h=200&fit=crop",
      students: 280,
      rating: 4.7
    },
    {
      title: "Advanced Violin Performance",
      description: "Prepare for professional performance with advanced repertoire and techniques.",
      duration: "20 weeks",
      level: "Advanced" as const,
      price: 299,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop",
      students: 150,
      rating: 4.9
    },
    {
      title: "Violin Ensemble & Chamber Music",
      description: "Learn to play in ensembles and master chamber music collaboration.",
      duration: "12 weeks",
      level: "Intermediate" as const,
      price: 179,
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=200&fit=crop",
      students: 210,
      rating: 4.5
    },
    {
      title: "Contemporary Violin Styles",
      description: "Explore modern violin techniques in jazz, rock, and electronic music.",
      duration: "8 weeks",
      level: "Advanced" as const,
      price: 159,
      image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=300&h=200&fit=crop",
      students: 180,
      rating: 4.4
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
            Violin Courses
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Embark on a musical journey with our violin courses. From classical traditions 
            to contemporary styles, develop your artistry with expert guidance.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {violinCourses.map((course, index) => (
            <CourseCard key={index} {...course} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ViolinCourses;