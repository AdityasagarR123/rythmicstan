import { Button } from "@/components/ui/button";
import { RainbowButton } from "@/components/ui/rainbow-button";
import { Music, ChevronDown, Menu, User, LogOut } from "lucide-react";
import { Link } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { useFirebase } from "@/contexts/FirebaseContext";
import { useUserProfile } from "@/hooks/useUserProfile";
import { useFirebaseAuth } from "@/hooks/useFirebaseAuth";
import { useToast } from "@/hooks/use-toast";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const Header = () => {
  const { user } = useFirebase();
  const { profile } = useUserProfile();
  const { signOut } = useFirebaseAuth();
  const { toast } = useToast();

  const handleSignOut = async () => {
    try {
      await signOut();
      toast({ title: 'Signed out successfully', description: 'Come back soon!' });
    } catch {
      toast({ title: 'Error signing out', description: 'Please try again.', variant: 'destructive' });
    }
  };

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 fixed top-0 w-full z-50">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <Music className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold">RhythmicLessons</span>
        </Link>
        
        <nav className="hidden md:flex items-center space-x-6">
          <Link to="/" className="text-sm font-medium hover:text-primary transition-colors">
            Home
          </Link>
          <Link to="/courses" className="text-sm font-medium hover:text-primary transition-colors">
            All Courses
          </Link>
          
          <Link to="/instructors" className="text-sm font-medium hover:text-primary transition-colors">
            Instructors
          </Link>
          <Link to="/reviews" className="text-sm font-medium hover:text-primary transition-colors">
            Reviews
          </Link>
          <Link to="/about" className="text-sm font-medium hover:text-primary transition-colors">
            About
          </Link>
        </nav>

        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span className="hidden sm:inline">{profile?.name || user.email}</span>
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-background border border-border shadow-lg z-50">
                  {profile?.role === 'student' && (
                    <DropdownMenuItem asChild>
                      <Link to="/student-dashboard" className="w-full cursor-pointer">
                        Student Dashboard
                      </Link>
                    </DropdownMenuItem>
                  )}
                  {profile?.role === 'instructor' && (
                    <DropdownMenuItem asChild>
                      <Link to="/instructor-dashboard" className="w-full cursor-pointer">
                        Instructor Dashboard
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer">
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/auth">Sign In</Link>
              </Button>
              <RainbowButton className="h-9 px-4 py-2 text-sm" asChild>
                <Link to="/auth">Get Started</Link>
              </RainbowButton>
            </>
          )}
          
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="md:hidden">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <nav className="mt-8 grid gap-4">
                <Link to="/" className="text-base font-medium" >Home</Link>
                <Link to="/courses" className="text-base font-medium" >All Courses</Link>
                <Link to="/instructors" className="text-base font-medium" >Instructors</Link>
                <Link to="/reviews" className="text-base font-medium" >Reviews</Link>
                <Link to="/about" className="text-base font-medium" >About</Link>
                {!user ? (
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <Button variant="ghost" size="sm" asChild>
                      <Link to="/auth">Sign In</Link>
                    </Button>
                    <RainbowButton className="h-9 px-4 py-2 text-sm" asChild>
                      <Link to="/auth">Get Started</Link>
                    </RainbowButton>
                  </div>
                ) : (
                  <>
                    {profile?.role === 'student' && (
                      <Link to="/student-dashboard" className="text-base font-medium">Student Dashboard</Link>
                    )}
                    {profile?.role === 'instructor' && (
                      <Link to="/instructor-dashboard" className="text-base font-medium">Instructor Dashboard</Link>
                    )}
                    <Button variant="secondary" onClick={handleSignOut} className="justify-start">
                      <LogOut className="w-4 h-4 mr-2" /> Sign Out
                    </Button>
                  </>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;