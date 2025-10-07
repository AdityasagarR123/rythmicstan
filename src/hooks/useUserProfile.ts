import { useState, useEffect } from 'react';
import { doc, setDoc, getDoc, updateDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useFirebase } from '../contexts/FirebaseContext';

export interface StudentProfile {
  id: string;
  email: string;
  name: string;
  role: 'student';
  createdAt: Date;
  updatedAt: Date;
  level?: 'beginner' | 'intermediate' | 'advanced';
  instruments?: string[];
  goals?: string[];
  enrolledCourses?: string[];
}

export interface InstructorProfile {
  id: string;
  email: string;
  name: string;
  role: 'instructor';
  createdAt: Date;
  updatedAt: Date;
  approved?: boolean;
  bio?: string;
  instruments?: string[];
  experience?: number;
  specializations?: string[];
  courses?: string[];
  rating?: number;
  totalStudents?: number;
}

export type UserProfile = StudentProfile | InstructorProfile;

export const useUserProfile = () => {
  const { user } = useFirebase();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProfile = async (userId: string) => {
    // kept for backward compatibility if needed elsewhere; prefer real-time listener below
    setLoading(true);
    setError(null);
    try {
      const instructorDoc = await getDoc(doc(db, 'instructors', userId));
      if (instructorDoc.exists()) {
        setProfile({ id: instructorDoc.id, ...instructorDoc.data() } as InstructorProfile);
      } else {
        const studentDoc = await getDoc(doc(db, 'students', userId));
        if (studentDoc.exists()) {
          setProfile({ id: studentDoc.id, ...studentDoc.data() } as StudentProfile);
        } else {
          setProfile(null);
        }
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const createStudentProfile = async (userId: string, data: Omit<StudentProfile, 'id' | 'createdAt' | 'updatedAt'>) => {
    setLoading(true);
    setError(null);
    try {
      const now = new Date();
      const studentProfile: StudentProfile = {
        id: userId,
        ...data,
        createdAt: now,
        updatedAt: now,
      };

      await setDoc(doc(db, 'students', userId), studentProfile);
      setProfile(studentProfile);
      return studentProfile;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createInstructorProfile = async (userId: string, data: Omit<InstructorProfile, 'id' | 'createdAt' | 'updatedAt'>) => {
    setLoading(true);
    setError(null);
    try {
      const now = new Date();
      const instructorProfile: InstructorProfile = {
        id: userId,
        ...data,
        createdAt: now,
        updatedAt: now,
      };

      await setDoc(doc(db, 'instructors', userId), instructorProfile);
      setProfile(instructorProfile);
      return instructorProfile;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const submitInstructorApplication = async (userId: string, data: { email: string; name: string; bio?: string; instruments?: string[]; experience?: number; specializations?: string[]; }) => {
    setLoading(true);
    setError(null);
    try {
      const now = new Date();
      const application = {
        id: userId,
        email: data.email,
        name: data.name,
        bio: data.bio || '',
        instruments: data.instruments || [],
        experience: data.experience || 0,
        specializations: data.specializations || [],
        status: 'pending',
        createdAt: now,
        updatedAt: now,
      } as any;

      await setDoc(doc(db, 'instructorApplications', userId), application);
      return application;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!profile) return;
    setLoading(true);
    setError(null);
    try {
      const updatedProfile = {
        ...profile,
        ...updates,
        updatedAt: new Date(),
      } as UserProfile;

      const collection = profile.role === 'student' ? 'students' : 'instructors';
      await updateDoc(doc(db, collection, profile.id), updatedProfile as any);
      setProfile(updatedProfile);
      return updatedProfile;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user) {
      setProfile(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const instructorRef = doc(db, 'instructors', user.uid);
    const studentRef = doc(db, 'students', user.uid);

    let instructorSnapshotSeen = false;
    let studentSnapshotSeen = false;
    let currentInstructor: InstructorProfile | null = null;
    let currentStudent: StudentProfile | null = null;

    const decideProfile = () => {
      // Prefer instructor profile if exists
      if (currentInstructor) {
        setProfile(currentInstructor);
      } else if (currentStudent) {
        setProfile(currentStudent);
      } else {
        setProfile(null);
      }
      if (instructorSnapshotSeen && studentSnapshotSeen) {
        setLoading(false);
      }
    };

    const unsubInstructor = onSnapshot(instructorRef, (snap) => {
      instructorSnapshotSeen = true;
      if (snap.exists()) {
        currentInstructor = { id: snap.id, ...(snap.data() as any) } as InstructorProfile;
      } else {
        currentInstructor = null;
      }
      decideProfile();
    }, (err) => {
      setError(err.message);
      instructorSnapshotSeen = true;
      decideProfile();
    });

    const unsubStudent = onSnapshot(studentRef, (snap) => {
      studentSnapshotSeen = true;
      if (snap.exists()) {
        currentStudent = { id: snap.id, ...(snap.data() as any) } as StudentProfile;
      } else {
        currentStudent = null;
      }
      decideProfile();
    }, (err) => {
      setError(err.message);
      studentSnapshotSeen = true;
      decideProfile();
    });

    return () => {
      unsubInstructor();
      unsubStudent();
    };
  }, [user]);

  return {
    profile,
    loading,
    error,
    createStudentProfile,
    createInstructorProfile,
    updateProfile,
    loadProfile,
    submitInstructorApplication,
  };
};
