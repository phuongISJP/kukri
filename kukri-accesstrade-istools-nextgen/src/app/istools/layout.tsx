'use client';

import React from 'react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { Sidebar } from '@/components/ui/tailwind';
import { SidebarProvider } from '@/contexts/SidebarContext';
import SidebarLayout from '@/components/layout/SidebarLayout';
import { Toaster } from 'sonner';

export default function ISToolsLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      <SidebarProvider>
        <div className="relative">
          <Sidebar />
          <SidebarLayout>
            {children}
          </SidebarLayout>
        </div>
        <Toaster 
          position="top-right"
          richColors
          closeButton
          duration={3000}
        />
      </SidebarProvider>
    </ProtectedRoute>
  );
}

