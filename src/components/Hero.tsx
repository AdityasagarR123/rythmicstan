import { Button } from "@/components/ui/button";
import { RainbowButton } from "@/components/ui/rainbow-button";
import { Link } from "react-router-dom";
import { GooeyText } from "@/components/ui/gooey-text-morphing";
import { Play, Star } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 h-24 flex items-center justify-center">
            <GooeyText
              texts={[
                "Beginner Level Guitar",
                "Intermediate Level Guitar",
                "Advance in Guitar",
                "80s Song",
                "90s Song",
                "20s Song",
                "Early 20s Song",
                "English Songs",
                "Specials of Artist",
              ]}
              morphTime={1.5}
              cooldownTime={1}
              className="font-bold"
              textClassName="text-3xl md:text-5xl lg:text-6xl bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent"
            />
          </div>
          
          <h1 className="mt-16 md:mt-24 text-xl md:text-2xl text-muted-foreground mb-6">
            Master Your Musical Journey
          </h1>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto">
            Your one‑stop platform to learn guitar across every genre you love — from
            80s and 90s classics to early 2000s hits and modern English songs. Follow
            structured paths from Beginner to Advanced, master techniques with
            step‑by‑step lessons, play along with practice tracks, and learn complete
            songs with accurate chords, tabs, and strumming patterns. Explore artist
            specials, curated song libraries, interactive tools, progress tracking,
            and community support — everything you need to become a confident
            guitarist, all in one place.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <RainbowButton className="px-8 py-3 text-base font-normal normal-case" asChild>
              <Link to="/auth">
                <Play className="mr-2 h-4 w-4" />
                Start Learning
              </Link>
            </RainbowButton>
            <Button variant="outline" size="lg" className="px-8 py-3" asChild>
              <a href="#featured-courses">Browse Courses</a>
            </Button>
          </div>
          
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span>Trusted by 10,000+ students</span>
          </div>
        </div>
      </div>
      
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
    </section>
  );
};

export default Hero;