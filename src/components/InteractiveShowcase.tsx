import { CircularGallery, GalleryItem } from "@/components/ui/circular-gallery";

// Default images
import guitarTeacher from "@/assets/guitar-teacher.jpg";
import guitarWhite from "@/assets/guitar-white.jpg";

// Eagerly load any custom instructor images you add under src/assets/instructors/
// Supported: .jpg, .jpeg, .png, .webp
const customInstructorImages = Object.values(
  import.meta.glob("@/assets/instructors/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" }) as Record<string, string>
);

function buildItemsFromImages(urls: string[]): GalleryItem[] {
  if (urls.length === 0) return [];
  return urls.map((url, index) => ({
    common: `Guest Guitarist ${index + 1}`,
    binomial: "Live Performer",
    photo: {
      url,
      text: "Captured on stage",
      pos: "50% 20%",
      by: "Showcase"
    }
  }));
}

const fallbackItems: GalleryItem[] = [
  {
    common: "Guitar Instructor",
    binomial: "Master of Strings",
    photo: {
      url: guitarTeacher,
      text: "Professional guitar teacher with 10+ years experience",
      pos: "50% 20%",
      by: "Music Academy",
    },
  },
  {
    common: "Lead Guitar Coach",
    binomial: "Solo Architect",
    photo: {
      url: guitarWhite,
      text: "Lead techniques, phrasing, and expressive soloing",
      pos: "50% 20%",
      by: "Music Academy",
    },
  },
];

const teachersData: GalleryItem[] = (
  buildItemsFromImages(customInstructorImages).length > 0
    ? buildItemsFromImages(customInstructorImages)
    : fallbackItems
);

const InteractiveShowcase = () => {
  return (
    <section className="py-16 bg-muted/50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Meet Our Expert Teachers
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn from experienced professionals who are passionate about music education. 
            Scroll to explore our 3D showcase of talented instructors.
          </p>
        </div>
        
        <div className="max-w-6xl mx-auto h-[500px]">
          <CircularGallery items={teachersData} radius={400} autoRotateSpeed={0.1} />
        </div>
      </div>
    </section>
  );
};

export default InteractiveShowcase;