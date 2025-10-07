import CourseCard from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const PianoCourses = () => {
  const navigate = useNavigate();
  
  const pianoCourses = [
    {
      title: "Piano Fundamentals",
      description: "Learn basic piano skills, note reading, and simple melodies. Perfect for beginners.",
      duration: "10 weeks",
      level: "Beginner" as const,
      price: 119,
      image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=300&h=200&fit=crop",
      students: 890,
      rating: 4.7
    },
    {
      title: "Classical Piano Repertoire",
      description: "Study masterpieces from Bach, Mozart, Chopin, and other classical composers.",
      duration: "14 weeks",
      level: "Intermediate" as const,
      price: 179,
      image: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=300&h=200&fit=crop",
      students: 650,
      rating: 4.9
    },
    {
      title: "Jazz Piano Essentials",
      description: "Master jazz harmonies, improvisation, and classic jazz standards.",
      duration: "12 weeks",
      level: "Advanced" as const,
      price: 199,
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=200&fit=crop",
      students: 420,
      rating: 4.8
    },
    {
      title: "Pop Piano & Chord Progressions",
      description: "Learn to play popular songs and understand modern chord progressions.",
      duration: "8 weeks",
      level: "Intermediate" as const,
      price: 149,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop",
      students: 780,
      rating: 4.6
    },
    {
      title: "Piano Composition & Songwriting",
      description: "Create your own music and learn the art of composition on piano.",
      duration: "10 weeks",
      level: "Advanced" as const,
      price: 189,
      image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=300&h=200&fit=crop",
      students: 320,
      rating: 4.7
    },
    {
      title: "Digital Piano & Technology",
      description: "Explore modern piano technology, recording, and digital instruments.",
      duration: "6 weeks",
      level: "Intermediate" as const,
      price: 129,
      image: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=300&h=200&fit=crop",
      students: 540,
      rating: 4.5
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
            Piano Courses
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the beauty of piano with our expert-led courses. From classical masterpieces 
            to modern compositions, unlock your potential at the keys.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pianoCourses.map((course, index) => (
            <CourseCard key={index} {...course} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PianoCourses;