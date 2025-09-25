'use client';

import { useContext } from 'react';
import { useRouter } from 'next/navigation';
import { AuthContext } from '@/contexts/AuthContext';
import { AuthContextType } from '@/types/auth';
import { AUTH_ROUTES } from '@/constants/auth';

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  const router = useRouter();

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  const { signOut: contextSignOut, ...rest } = context;

  const signOut = () => {
    contextSignOut();
    router.push(AUTH_ROUTES.signIn);
  };

  return { ...rest, signOut };
}

export default useAuth;
