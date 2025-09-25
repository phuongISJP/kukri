'use client';

import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useSidebar } from '@/contexts/SidebarContext';
import { Bell, User } from 'lucide-react';

interface SidebarLayoutProps {
  children: React.ReactNode;
}

export function SidebarLayout({ children }: SidebarLayoutProps) {
  const { authState } = useAuth();
  const { isCollapsed, isMobile, isOpen } = useSidebar();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content Area */}
      <div
        className={`
          transition-all duration-300 ease-in-out min-h-screen
          ${!isMobile ? (isCollapsed ? 'ml-20' : 'ml-80') : 'ml-0'}
        `}
      >
        {/* Top Header Bar */}
        <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4 h-[81px]">
            {/* Page Title Area - Left side */}
            <div className="flex items-center space-x-4">
              {/* Mobile: Add left padding to avoid hamburger button */}
              <div className={`${isMobile ? 'ml-16' : ''} md:ml-0`}>
               
              </div>
            </div>

            {/* User Info and Actions - Right side */}
            <div className="flex items-center space-x-4">
              {/* User Profile */}
              <div className="flex items-center space-x-3 px-3 py-2 bg-gray-50 rounded-md">
                <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-white" />
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-gray-900">
                    {authState.user?.email || authState.user?.userUid || 'User'}
                  </p>
                  <p className="text-xs text-gray-500">
                    Staff Member  {/* replace with user role */}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1">
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

export default SidebarLayout;
