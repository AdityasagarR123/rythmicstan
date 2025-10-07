import React, { useMemo, useRef, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Award, Users, Calendar, Guitar } from "lucide-react";
import heroImg from "@/assets/instructors/1.jpg";
import g1 from "@/assets/instructors/1.jpg";
import g2 from "@/assets/instructors/2.jpg";
import g3 from "@/assets/instructors/3.jpg";
import Floating, { FloatingElement } from "@/components/ui/parallax-floating";

const Instructors = () => {
  const name = "Ravi Kumar";
  const title = "Grade 8 Lead Guitarist";
  const subtitle = "Lead guitarist of Shiv Live Band • Owner & Founder of RhythmicStan";
  const experienceYears = 10;
  const totalStudents = 1200;
  const rating = 4.9;
  const specialties = ["Lead Guitar", "Technique", "Improvisation", "Stage Performance", "Music Theory"];
  const achievements = [
    "Lead guitarist for Shiv Live Band across 100+ live shows",
    "Grade 8 certification with distinction in Guitar",
    "Founder of RhythmicStan music academy",
    "Trained 300+ students to performance-ready level",
    "Session guitarist for studio recordings and commercials",
  ];

  const Sparkles: React.FC<{ count?: number }> = ({ count = 14 }) => {
    const seeds = useMemo(() => Array.from({ length: count }, (_, i) => i), [count]);
    return (
      <div className="pointer-events-none absolute inset-0">
        {seeds.map((i) => {
          const top = Math.random() * 90 + 5; // 5% - 95%
          const left = Math.random() * 90 + 5;
          const delay = (i % 6) * 150;
          const size = i % 3 === 0 ? 6 : i % 3 === 1 ? 4 : 3;
          return (
            <span
              key={i}
              className="absolute rounded-full bg-white/90 shadow-[0_0_10px_rgba(255,255,255,0.7)] mix-blend-screen opacity-0 group-hover:opacity-80 transition-opacity duration-300"
              style={{ top: `${top}%`, left: `${left}%`, width: size, height: size, animation: `ping 1.6s linear ${delay}ms infinite` }}
            />
          );
        })}
      </div>
    );
  };

  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!bannerRef.current) return;
    const rect = bannerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rx = ((y - centerY) / centerY) * -10;
    const ry = ((x - centerX) / centerX) * 10;
    setRotateX(rx);
    setRotateY(ry);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  const handleMouseEnter = () => setIsHovered(true);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative">
        <div className="container py-8 md:py-12" style={{ marginTop: "100px" }}>
          <div
            ref={bannerRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="group relative rounded-2xl overflow-hidden"
            style={{ perspective: "1200px" }}
          >
            <div
              className="relative transition-transform duration-200 ease-out"
              style={{
                transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) ${isHovered ? "scale(1.02)" : "scale(1)"}`,
                transformStyle: "preserve-3d",
              }}
            >
              <img src={heroImg} alt={name} className="w-full h-[320px] md:h-[480px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />

              {/* Glossy and shine overlays */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-white/10 to-transparent opacity-40 pointer-events-none" />
              <div
                className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at ${((rotateY + 10) / 20) * 100}% ${((rotateX + 10) / 20) * 100}%, rgba(255,255,255,0.35) 0%, transparent 50%)`,
                }}
              />
              <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent opacity-30 pointer-events-none" />

              <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-end" style={{ transform: "translateZ(30px)" }}>
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <Badge className="bg-primary">
                      <div className="flex items-center gap-2"><Guitar className="w-4 h-4" /> Guitar</div>
                    </Badge>
                    <Badge variant="secondary">Lead Guitar</Badge>
                  </div>
                  <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg">Instructor — {name}</h1>
                  <p className="mt-2 text-white/90 text-sm md:text-lg">{title}</p>
                  <p className="mt-1 text-white/80 text-xs md:text-base">{subtitle}</p>
                  <div className="mt-5 flex gap-2">
                    <div className="w-16 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full" />
                    <div className="w-10 h-1 bg-gradient-to-r from-pink-400 to-blue-400 rounded-full" />
                    <div className="w-6 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full" />
                  </div>
                </div>
              </div>
              {/* Sparkles overlay */}
              <Sparkles />
            </div>
            <div
              className="absolute inset-0 bg-black/40 blur-2xl -z-10 transition-all duration-200"
              style={{ transform: "translateZ(-50px) scale(0.96)", opacity: isHovered ? 0.5 : 0.3 }}
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section>
        <div className="container pb-4 md:pb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-base">Experience</CardTitle></CardHeader>
              <CardContent className="pt-0 text-2xl font-bold flex items-center gap-2"><Calendar className="w-5 h-5" />{experienceYears}+ yrs</CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-base">Students</CardTitle></CardHeader>
              <CardContent className="pt-0 text-2xl font-bold flex items-center gap-2"><Users className="w-5 h-5" />{totalStudents.toLocaleString()}</CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-base">Rating</CardTitle></CardHeader>
              <CardContent className="pt-0 text-2xl font-bold flex items-center gap-2"><Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />{rating}</CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-base">Specialties</CardTitle></CardHeader>
              <CardContent className="pt-0 text-2xl font-bold">{specialties.length}</CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About & Achievements */}
      <section>
        <div className="container pb-8 md:pb-12 grid md:grid-cols-3 gap-6">
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>About Ravi</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Ravi Kumar is a seasoned guitarist renowned for his expressive lead playing and stage presence. With a Grade 8 certification
                and a decade of performance and teaching experience, he mentors students from fundamentals to advanced improvisation and
                live performance confidence.
              </p>
              <div className="flex flex-wrap gap-2">
                {specialties.map((s) => (
                  <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Key Achievements</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {achievements.map((a, i) => (
                  <li key={i} className="flex gap-2"><Award className="w-4 h-4 text-primary mt-0.5" /><span>{a}</span></li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Gallery */}
      <section>
        <div className="container pb-12 md:pb-16">
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-bold">Instructor Gallery</h2>
            <p className="text-muted-foreground mt-2">A glimpse into Ravi's musical journey and teaching.</p>
          </div>
          <div className="relative">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 relative min-h-[224px]">
              <Card className="overflow-hidden relative">
                <div className="group relative h-56">
                  <img src={g1} alt="gallery 1" className="w-full h-full object-cover" />
                  <Sparkles count={10} />
                </div>
                <Floating sensitivity={-1}>
                  <FloatingElement depth={0.8} className="top-4 left-4">
                    <div className="h-8 w-8 rounded-full bg-white/40 blur-md" />
                  </FloatingElement>
                </Floating>
              </Card>
              <Card className="overflow-hidden relative">
                <div className="group relative h-56">
                  <img src={g2} alt="gallery 2" className="w-full h-full object-cover" />
                  <Sparkles count={10} />
                </div>
                <Floating sensitivity={-1}>
                  <FloatingElement depth={1.2} className="top-6 right-6">
                    <div className="h-6 w-6 rounded-full bg-white/30 blur-md" />
                  </FloatingElement>
                </Floating>
              </Card>
              <Card className="overflow-hidden relative">
                <div className="group relative h-56">
                  <img src={g3} alt="gallery 3" className="w-full h-full object-cover" />
                  <Sparkles count={10} />
                </div>
                <Floating sensitivity={-1}>
                  <FloatingElement depth={1} className="bottom-6 left-1/2 -ml-3">
                    <div className="h-6 w-6 rounded-full bg-white/30 blur-md" />
                  </FloatingElement>
                </Floating>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="container pb-16">
          <Card className="overflow-hidden">
            <div className="p-6 md:p-10 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10">
              <h3 className="text-xl md:text-2xl font-bold">Learn Lead Guitar with Ravi Kumar</h3>
              <p className="text-muted-foreground mt-2 max-w-2xl">Structured lessons tailored to your level—technique, phrasing, improvisation, and stage confidence.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge className="bg-primary">Beginner Friendly</Badge>
                <Badge variant="secondary">Performance Coaching</Badge>
                <Badge variant="secondary">Technique Drills</Badge>
              </div>
              <div className="mt-6 flex gap-3">
                <a href="/courses" className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-primary-foreground text-sm font-medium hover:opacity-90">Explore Courses</a>
                <a href="/auth" className="inline-flex items-center justify-center rounded-md border px-4 py-2 text-sm font-medium hover:bg-muted">Start Learning</a>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Instructors;