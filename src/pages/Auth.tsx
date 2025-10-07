import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useFirebaseAuth } from '@/hooks/useFirebaseAuth';
import { useUserProfile } from '@/hooks/useUserProfile';
import { useToast } from '@/hooks/use-toast';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useNavigate } from 'react-router-dom';
import { getDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const Auth: React.FC = () => {
  const { signIn, signUp, signInWithGoogle, loading } = useFirebaseAuth();
  const { createStudentProfile } = useUserProfile();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [isSignUp, setIsSignUp] = React.useState(false);
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [name, setName] = React.useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (isSignUp) {
        // Handle signup
        const user = await signUp(email, password, name);

        // Always create student profile
        await createStudentProfile(user.uid, {
          email: user.email!,
          name: name,
          role: 'student',
        });

        toast({ title: 'Account created', description: 'Welcome Student!' });
        navigate('/student-dashboard', { replace: true });
      } else {
        // Handle login
        await signIn(email, password);
        toast({ title: 'Signed in', description: 'Welcome back!' });
        navigate('/student-dashboard', { replace: true });
      }
    } catch (err: any) {
      toast({
        title: 'Authentication failed',
        description: err.message || 'Please try again.',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 bg-gradient-to-br from-background via-background/95 to-background">
        <div className="max-w-md mx-auto px-4 py-12">
          <Card className="bg-card/60 backdrop-blur-md border-border/50 shadow-glow">
            <CardHeader>
              <CardTitle className="text-2xl">
                {isSignUp ? 'Create account' : 'Sign in'}
              </CardTitle>
              <CardDescription>Access your courses and dashboard</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {isSignUp && (
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Enter your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-background/50 border-border/70 focus:border-primary"
                      required
                    />
                  </div>
                )}
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-background/50 border-border/70 focus:border-primary"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-background/50 border-border/70 focus:border-primary"
                    required
                  />
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading
                    ? isSignUp
                      ? 'Creating Account...'
                      : 'Signing In...'
                    : isSignUp
                    ? 'Create Account'
                    : 'Sign In'}
                </Button>
              </form>

              <div className="my-4 text-center text-sm text-muted-foreground">or</div>

              <Button
                variant="outline"
                className="w-full"
                disabled={loading}
                onClick={async () => {
                  try {
                    const user = await signInWithGoogle();

                    // Ensure Firestore student profile exists
                    if (user) {
                      const studentDoc = await getDoc(doc(db, 'students', user.uid));
                      if (!studentDoc.exists()) {
                        await createStudentProfile(user.uid, {
                          email: user.email || '',
                          name: user.displayName || user.email || 'New Student',
                          role: 'student',
                        });
                      }
                    }

                    toast({ title: 'Signed in with Google' });
                    navigate('/student-dashboard', { replace: true });
                  } catch (err: any) {
                    toast({
                      title: 'Google sign-in failed',
                      description: err.message || 'Please try again.',
                      variant: 'destructive',
                    });
                  }
                }}
              >
                Continue with Google
              </Button>

              <div className="mt-4 text-center text-sm">
                {isSignUp ? (
                  <span>
                    Already have an account?{' '}
                    <button
                      type="button"
                      className="text-primary underline"
                      onClick={() => setIsSignUp(false)}
                    >
                      Sign in
                    </button>
                  </span>
                ) : (
                  <span>
                    New here?{' '}
                    <button
                      type="button"
                      className="text-primary underline"
                      onClick={() => setIsSignUp(true)}
                    >
                      Create an account
                    </button>
                  </span>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Auth;
