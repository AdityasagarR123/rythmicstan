import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedCourses from "@/components/FeaturedCourses";
import InteractiveShowcase from "@/components/InteractiveShowcase";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <FeaturedCourses />
        <InteractiveShowcase />
        {/* Removed multi-instrument section for guitar-only focus */}
      </main>
      <Footer />
    </div>
  );
};

export default Index;
