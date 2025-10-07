import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote, ThumbsUp } from "lucide-react";

const Reviews = () => {
  const reviews = [
    {
      name: "Alex Rivera",
      course: "Guitar Fundamentals",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      review: "Mike is an incredible instructor! I went from never touching a guitar to playing my favorite songs in just 8 weeks. The course structure is perfect for beginners.",
      date: "2 weeks ago",
      verified: true,
      helpful: 24
    },
    {
      name: "Emma Thompson",
      course: "Classical Piano",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616c4e04edf?w=100&h=100&fit=crop",
      review: "Maria's teaching style is exceptional. She breaks down complex classical pieces into manageable sections. I'm now confidently playing Chopin!",
      date: "1 month ago",
      verified: true,
      helpful: 31
    },
    {
      name: "James Wilson",
      course: "Violin Basics",
      rating: 4,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
      review: "Elena is patient and knowledgeable. The violin is challenging but her step-by-step approach made it manageable. Highly recommend!",
      date: "3 weeks ago",
      verified: true,
      helpful: 18
    },
    {
      name: "Sophie Chen",
      course: "Jazz Piano",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      review: "David's jazz course opened up a whole new world for me. His improvisation techniques are game-changing. Worth every penny!",
      date: "2 months ago",
      verified: true,
      helpful: 42
    },
    {
      name: "Michael Brown",
      course: "Electric Guitar Rock",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
      review: "Jake's rock guitar course is amazing! I can finally play the solos I've always dreamed of. The progression from basics to advanced is seamless.",
      date: "1 week ago",
      verified: true,
      helpful: 15
    },
    {
      name: "Lisa Zhang",
      course: "Piano Composition",
      rating: 5,
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
      review: "Sarah helped me write my first song! Her songwriting techniques and theory knowledge are incredible. I feel like a real musician now.",
      date: "5 days ago",
      verified: true,
      helpful: 9
    },
    {
      name: "Carlos Martinez",
      course: "Classical Violin",
      rating: 4,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      review: "Giuseppe's classical approach is traditional yet effective. I've learned so much about proper technique. The Italian style is beautiful.",
      date: "1 month ago",
      verified: true,
      helpful: 27
    },
    {
      name: "Rachel Davis",
      course: "Acoustic Fingerstyle",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616c4e04edf?w=100&h=100&fit=crop",
      review: "Emma's fingerstyle course is absolutely beautiful. I can now play intricate melodies that sound like magic. Best investment I've made!",
      date: "3 days ago",
      verified: true,
      helpful: 7
    },
    {
      name: "David Kim",
      course: "Jazz Guitar",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
      review: "David's theory knowledge is unmatched. I understand jazz harmony now in ways I never thought possible. Truly transformative!",
      date: "2 weeks ago",
      verified: true,
      helpful: 33
    }
  ];

  const averageRating = 4.8;
  const totalReviews = 1247;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container py-24">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Student Reviews
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            See what our students say about their learning experience with our expert instructors.
          </p>
          
          <div className="flex items-center justify-center gap-6 mb-8">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-6 h-6 ${i < Math.floor(averageRating) ? 'fill-current text-yellow-500' : 'text-gray-300'}`} 
                  />
                ))}
              </div>
              <span className="text-2xl font-bold">{averageRating}</span>
            </div>
            <div className="text-muted-foreground">
              Based on {totalReviews.toLocaleString()} reviews
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <img 
                    src={review.image} 
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold">{review.name}</h3>
                      {review.verified && (
                        <Badge variant="secondary" className="text-xs">
                          Verified
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{review.course}</p>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${i < review.rating ? 'fill-current text-yellow-500' : 'text-gray-300'}`} 
                        />
                      ))}
                      <span className="text-xs text-muted-foreground ml-2">{review.date}</span>
                    </div>
                  </div>
                </div>
                
                <div className="relative mb-4">
                  <Quote className="w-6 h-6 text-muted-foreground mb-2" />
                  <p className="text-sm leading-relaxed italic">
                    "{review.review}"
                  </p>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <ThumbsUp className="w-4 h-4" />
                    <span>{review.helpful} found this helpful</span>
                  </div>
                  <button className="text-sm text-primary hover:underline">
                    Helpful
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Want to share your experience? We'd love to hear from you!
          </p>
          <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors">
            Write a Review
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Reviews;