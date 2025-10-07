import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useFirebase } from '../contexts/FirebaseContext';
import { useUserProfile } from '../hooks/useUserProfile';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  requireRole?: 'student' | 'instructor';
  redirectTo?: string;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requireAuth = true,
  requireRole,
  redirectTo = '/auth'
}) => {
  const { user, authInitializing } = useFirebase();
  const { profile, loading } = useUserProfile();
  const location = useLocation();

  if (authInitializing || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (requireAuth && !user) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  if (user && location.pathname === '/auth') {
    // Redirect authenticated users to their appropriate dashboard
    if (profile?.role === 'instructor') {
      return <Navigate to="/instructor-dashboard" replace />;
    } else if (profile?.role === 'student') {
      return <Navigate to="/student-dashboard" replace />;
    } else {
      return <Navigate to="/" replace />;
    }
  }

  if (requireRole && profile && profile.role !== requireRole) {
    // Redirect users to their appropriate dashboard if they're on the wrong one
    if (profile.role === 'instructor') {
      return <Navigate to="/instructor-dashboard" replace />;
    } else if (profile.role === 'student') {
      return <Navigate to="/student-dashboard" replace />;
    } else {
      return <Navigate to="/" replace />;
    }
  }

  // If a role is required but profile isn't ready yet, hold
  if (requireRole && !profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;
