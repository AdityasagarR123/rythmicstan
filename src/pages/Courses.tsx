import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CourseCard from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Filter } from "lucide-react";
import { useCollection } from "@/hooks/useFirestore";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { db } from "@/lib/firebase";
import { useFirebase } from "@/contexts/FirebaseContext";
import { doc, runTransaction, serverTimestamp, arrayUnion, increment } from "firebase/firestore";

const Courses = () => {
  const { data: courseDocs, loading } = useCollection("courses");
  const { user } = useFirebase();
  const [isRedeemOpen, setIsRedeemOpen] = useState(false);
  const [redeemCode, setRedeemCode] = useState("");
  const [selectedCourse, setSelectedCourse] = useState<any | null>(null);
  const [redeeming, setRedeeming] = useState(false);

  const handleEnrollClick = (course: any) => {
    setSelectedCourse(course);
    setIsRedeemOpen(true);
  };

  const redeemPurchaseCode = async () => {
    if (!user) {
      alert("Please sign in to enroll.");
      return;
    }
    if (!selectedCourse || !redeemCode.trim()) return;
    setRedeeming(true);
    try {
      const codeId = redeemCode.trim();
      const codeRef = doc(db, "purchaseCodes", codeId);
      const studentRef = doc(db, "students", user.uid);

      await runTransaction(db, async (tx) => {
        const codeSnap = await tx.get(codeRef);
        if (!codeSnap.exists()) {
          throw new Error("Invalid code");
        }
        const codeData: any = codeSnap.data();
        if (codeData.isRedeemed) {
          throw new Error("Code already used");
        }
        if (codeData.courseId !== selectedCourse.id) {
          throw new Error("Code not valid for this course");
        }

        // mark code as redeemed
        tx.set(codeRef, {
          ...codeData,
          isRedeemed: true,
          redeemedBy: user.uid,
          redeemedAt: serverTimestamp(),
        });

        // enroll student
        tx.set(
          studentRef,
          {
            id: user.uid,
            role: "student",
            email: user.email || "",
            name: user.displayName || "",
            enrolledCourses: arrayUnion(selectedCourse.id),
            updatedAt: serverTimestamp(),
          },
          { merge: true } as any
        );

      });

      alert("Enrollment successful!");
      setIsRedeemOpen(false);
      setRedeemCode("");
      setSelectedCourse(null);
    } catch (err: any) {
      alert(err.message || "Redemption failed");
    } finally {
      setRedeeming(false);
    }
  };

  const levels = ["All", "Beginner", "Intermediate", "Advanced"];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="py-20 md:py-32">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                All Courses
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Discover our complete collection of music courses designed by professional musicians. 
                From beginner to advanced levels, find the perfect course for your musical journey.
              </p>
            </div>
          </div>
        </section>

        {/* Filters Section */}
        <section className="py-8 bg-muted/30">
          <div className="container">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input 
                  placeholder="Search courses..." 
                  className="pl-10"
                />
              </div>
              
              <div className="flex items-center gap-4">
                <Button variant="outline" size="sm">
                  <Filter className="mr-2 h-4 w-4" />
                  Filters
                </Button>
                
                <div className="flex gap-2">
                  {levels.map((level) => (
                    <Badge key={level} variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                      {level}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Courses Grid */}
        <section className="py-16">
          <div className="container">
            {loading ? (
              <div className="text-center text-muted-foreground">Loading courses...</div>
            ) : courseDocs.length === 0 ? (
              <div className="text-center text-muted-foreground">No courses found.</div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courseDocs.map((c: any) => (
                  <CourseCard
                    key={c.id}
                    title={c.name || c.title || "Untitled Course"}
                    description={c.description || ""}
                    level={(c.level as any) || "Beginner"}
                    duration={c.duration || ""}
                    students={Number(c.totalStudents || c.students || 0)}
                    rating={Number(c.rating || 0)}
                    price={Number(c.price || 0)}
                    image={c.image || "/placeholder.svg"}
                    onEnroll={() => handleEnrollClick(c)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <Dialog open={isRedeemOpen} onOpenChange={setIsRedeemOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Enter Purchase Code</DialogTitle>
              <DialogDescription>Enter the one-time code provided by your instructor to enroll in this course.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <Input
                placeholder="Purchase code"
                value={redeemCode}
                onChange={(e) => setRedeemCode(e.target.value)}
              />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsRedeemOpen(false)} disabled={redeeming}>Cancel</Button>
              <Button onClick={redeemPurchaseCode} disabled={redeeming || !redeemCode.trim()}>
                {redeeming ? "Redeeming..." : "Redeem & Enroll"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </main>
      <Footer />
    </div>
  );
};

export default Courses;