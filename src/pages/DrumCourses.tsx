import CourseCard from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const DrumCourses = () => {
  const navigate = useNavigate();
  
  const drumCourses = [
    {
      title: "Beginner Drum Basics",
      description: "Learn fundamental drumming techniques, basic beats, and proper stick technique.",
      duration: "8 weeks",
      level: "Beginner" as const,
      price: 109,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop",
      students: 680,
      rating: 4.7
    },
    {
      title: "Rock Drumming Essentials",
      description: "Master rock beats, fills, and develop your groove with classic rock patterns.",
      duration: "10 weeks",
      level: "Intermediate" as const,
      price: 149,
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=200&fit=crop",
      students: 520,
      rating: 4.8
    },
    {
      title: "Jazz Drums & Improvisation",
      description: "Explore jazz rhythms, swing patterns, and learn to improvise like a pro.",
      duration: "12 weeks",
      level: "Advanced" as const,
      price: 189,
      image: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=300&h=200&fit=crop",
      students: 340,
      rating: 4.9
    },
    {
      title: "Electronic Drums & Production",
      description: "Learn electronic drumming, programming beats, and music production.",
      duration: "8 weeks",
      level: "Intermediate" as const,
      price: 159,
      image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=300&h=200&fit=crop",
      students: 450,
      rating: 4.6
    },
    {
      title: "Latin Percussion & Rhythms",
      description: "Master Latin rhythms, conga, bongos, and traditional percussion instruments.",
      duration: "10 weeks",
      level: "Intermediate" as const,
      price: 139,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop",
      students: 290,
      rating: 4.7
    },
    {
      title: "Advanced Drum Techniques",
      description: "Master complex polyrhythms, odd time signatures, and professional performance skills.",
      duration: "14 weeks",
      level: "Advanced" as const,
      price: 219,
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=200&fit=crop",
      students: 180,
      rating: 4.8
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
            Drum Courses
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Feel the rhythm and master the beat with our comprehensive drum courses. 
            From basic patterns to advanced techniques, find your groove.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {drumCourses.map((course, index) => (
            <CourseCard key={index} {...course} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DrumCourses;