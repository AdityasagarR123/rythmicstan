import { GlowCard } from "@/components/ui/spotlight-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Star } from "lucide-react";

interface CourseCardProps {
  title: string;
  description: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  students: number;
  rating: number;
  price: number;
  image: string;
  onEnroll?: () => void;
}

const CourseCard = ({
  title,
  description,
  level,
  duration,
  students,
  rating,
  price,
  image,
  onEnroll
}: CourseCardProps) => {
  const levelColors = {
    Beginner: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    Intermediate: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
    Advanced: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
  };

  return (
    <GlowCard 
      customSize={true} 
      glowColor="blue"
      className="group hover:-translate-y-1 transition-all duration-300 w-full h-auto"
    >
      <div className="flex flex-col h-full">
        <div className="aspect-video bg-muted rounded-lg mb-4 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        
        <div className="flex items-center justify-between mb-2">
          <Badge className={levelColors[level]}>
            {level}
          </Badge>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm text-muted-foreground">{rating}</span>
          </div>
        </div>
        
        <h3 className="text-lg font-semibold leading-tight mb-3 text-foreground">{title}</h3>
        
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2 flex-grow">
          {description}
        </p>
        
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{students.toLocaleString()}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="text-2xl font-bold text-primary">
            ${price}
          </div>
          <Button onClick={onEnroll}>
            Enroll Now
          </Button>
        </div>
      </div>
    </GlowCard>
  );
};

export default CourseCard;