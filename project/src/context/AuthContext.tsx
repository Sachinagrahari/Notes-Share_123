
"use client";

import type { User } from 'firebase/auth'; // Still imported for type consistency if User type is used elsewhere
import type { ReactNode } from 'react';
import { createContext, useContext } from 'react'; // Removed useEffect, useState, onAuthStateChanged
// Removed: import { auth } from '@/lib/firebase';
// Removed: import { Skeleton } from '@/components/ui/skeleton';

interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    // This might still be thrown if a component uses useAuth without AuthProvider,
    // but AppShell is no longer enforcing AuthProvider.
    // Consider if this error is still appropriate or should be handled differently.
    // For now, keeping it to highlight potential misuse if not wrapped,
    // though the primary wrapper in RootLayout is removed.
    throw new Error('useAuth must be used within an AuthProvider (even if simplified)');
  }
  return context;
}

interface AuthProviderProps {
  children: ReactNode;
}

// Simplified AuthProvider: No longer interacts with Firebase for auth state.
// This version is to prevent breaking components that might still import `useAuth`.
// Ideally, those components would also be updated to not rely on auth state
// if authentication is fully removed.
export function AuthProvider({ children }: AuthProviderProps) {
  const value = {
    currentUser: null,
    loading: false,
  };

  // No longer shows a loading skeleton as loading is always false.
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
