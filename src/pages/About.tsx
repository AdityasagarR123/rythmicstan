import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Music, Users, Award, Globe, Heart, Star } from "lucide-react";

const About = () => {
  const stats = [
    { icon: Users, label: "Happy Students", value: "10,000+" },
    { icon: Music, label: "Courses Available", value: "50+" },
    { icon: Award, label: "Expert Instructors", value: "25+" },
    { icon: Globe, label: "Countries Reached", value: "45+" }
  ];

  const values = [
    {
      icon: Heart,
      title: "Passion for Music",
      description: "We believe music is a universal language that brings joy and connects people across cultures."
    },
    {
      icon: Star,
      title: "Excellence in Teaching",
      description: "Our instructors are not just talented musicians, but also dedicated educators who care about your progress."
    },
    {
      icon: Users,
      title: "Community First",
      description: "We've built a supportive community where students can learn, grow, and share their musical journey together."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container py-24">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About Music Academy
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            Founded in 2015, Music Academy has been transforming lives through music education. 
            We're not just another online music school - we're your musical family, dedicated to 
            helping you discover the joy and fulfillment that comes from creating beautiful music.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center p-6">
              <CardContent className="p-0">
                <stat.icon className="w-8 h-8 mx-auto mb-4 text-primary" />
                <div className="text-2xl font-bold mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                It all started when our founder, a passionate musician and educator, realized that traditional 
                music education wasn't accessible to everyone. Many talented individuals were unable to pursue 
                their musical dreams due to geographical limitations, time constraints, or financial barriers.
              </p>
              <p>
                That's when the idea for Music Academy was born - to create an online platform that would make 
                world-class music education accessible to anyone, anywhere. We partnered with renowned musicians 
                and educators to create comprehensive courses that rival the best conservatories.
              </p>
              <p>
                Today, we're proud to have helped thousands of students discover their musical potential, from 
                complete beginners picking up their first instrument to advanced players refining their craft.
              </p>
            </div>
          </div>
          <div className="space-y-6">
            <img 
              src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500&h=300&fit=crop" 
              alt="Music education" 
              className="rounded-lg shadow-lg w-full"
            />
            <div className="flex gap-4">
              <img 
                src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=240&h=160&fit=crop" 
                alt="Guitar practice" 
                className="rounded-lg flex-1"
              />
              <img 
                src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=240&h=160&fit=crop" 
                alt="Guitar lesson" 
                className="rounded-lg flex-1"
              />
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-6">
                <CardContent className="p-0">
                  <value.icon className="w-12 h-12 mx-auto mb-4 text-primary" />
                  <h3 className="text-xl font-semibold mb-4">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Mission Section */}
        <div className="bg-muted/50 rounded-lg p-8 mb-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-6">
              To democratize music education by making high-quality instruction accessible to everyone, 
              regardless of their location, schedule, or background. We believe that everyone deserves 
              the opportunity to experience the transformative power of music.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <Badge variant="secondary">Accessible Learning</Badge>
              <Badge variant="secondary">Expert Instruction</Badge>
              <Badge variant="secondary">Flexible Scheduling</Badge>
              <Badge variant="secondary">Supportive Community</Badge>
              <Badge variant="secondary">Proven Results</Badge>
            </div>
          </div>
        </div>

        {/* Genres Showcase */}
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-8">Explore Genres</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-primary mb-2">80s Classics</div>
              <div className="text-sm text-muted-foreground">Iconic riffs, power chords, and timeless solos</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary mb-2">90s Hits</div>
              <div className="text-sm text-muted-foreground">Grunge rhythms, alternative grooves, catchy progressions</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary mb-2">Early 2000s</div>
              <div className="text-sm text-muted-foreground">Pop-rock anthems, emo progressions, modern tones</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary mb-2">English Specials</div>
              <div className="text-sm text-muted-foreground">Artist spotlights and signature playing styles</div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default About;