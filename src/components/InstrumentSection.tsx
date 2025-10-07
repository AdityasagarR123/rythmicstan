import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Guitar, Music2, Piano, Drum } from "lucide-react";
import { useNavigate } from "react-router-dom";

const InstrumentSection = () => {
  const navigate = useNavigate();
  
  const instruments = [
    {
      name: "Guitar",
      icon: Guitar,
      description: "Master acoustic and electric guitar with our comprehensive courses",
      levels: ["Beginner to Intermediate", "Intermediate to Advanced"],
      courses: 12,
      image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=600&h=400&fit=crop",
      route: "/guitar"
    },
    {
      name: "Drums",
      icon: Drum,
      description: "Learn rhythm, beats, and advanced drumming techniques",
      levels: ["Beginner", "Intermediate", "Advanced"],
      courses: 8,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
      route: "/drums"
    },
    {
      name: "Piano",
      icon: Piano,
      description: "Classical and modern piano techniques for all skill levels",
      levels: ["Beginner", "Intermediate", "Advanced"],
      courses: 10,
      image: "https://images.unsplash.com/photo-1552422535-c45813c61732?w=600&h=400&fit=crop",
      route: "/piano"
    },
    {
      name: "Other Instruments",
      icon: Music2,
      description: "Violin, saxophone, bass, and more instruments to explore",
      levels: ["Various Levels"],
      courses: 15,
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop",
      route: "/violin"
    }
  ];

  return (
    <section className="py-16">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Choose Your Instrument
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our comprehensive collection of courses for different instruments, 
            each designed to take you from beginner to professional level.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {instruments.map((instrument, index) => {
            const IconComponent = instrument.icon;
            return (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="aspect-video bg-muted rounded-lg mb-4 overflow-hidden">
                    <img
                      src={instrument.image}
                      alt={instrument.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{instrument.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{instrument.courses} courses available</p>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    {instrument.description}
                  </p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold mb-2">Available Levels:</h4>
                    <div className="flex flex-wrap gap-2">
                      {instrument.levels.map((level, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm"
                        >
                          {level}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <Button className="w-full" onClick={() => navigate(instrument.route)}>
                    Explore {instrument.name} Courses
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default InstrumentSection;