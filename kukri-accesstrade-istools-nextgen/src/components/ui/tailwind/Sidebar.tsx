'use client';

import React, {useMemo, useState} from 'react';
import {usePathname, useRouter} from 'next/navigation';
import {BarChart3, ChevronLeft, Home, LogOut, Menu, RefreshCw, Search, Shield, X, Activity} from 'lucide-react';
import {useAuth} from '@/hooks/useAuth';
import {useSidebar} from '@/contexts/SidebarContext';
import {getTestId} from '@/utils/testId';
import {usePermission} from '@/hooks/usePermission';
import {PERMISSIONS} from '@/constants/permissions';

export interface NavigationItem {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  badge?: string;
  description?: string;
}

export interface SidebarProps {
  className?: string;
  navigationItems?: NavigationItem[];
}


const defaultNavigationItems: NavigationItem[] = [
  {
    id: "dashboard",
    name: "Dashboard",
    icon: Home,
    href: "/istools",
    description: "Main dashboard overview"
  },
  {
    id: "rank-history",
    name: "Rank History Report",
    icon: BarChart3,
    href: "/istools/rank-history-report",
    description: "Publisher ranking reports"
  },
  {
    id: "postback-monitoring",
    name: "Postback Monitoring",
    icon: Activity,
    href: "/istools/postback-monitoring",
    description: "Monitor postback delivery performance"
  },
  {
    id: "click-flood-detection",
    name: "Click Flood Detection",
    icon: Shield,
    href: "/istools/click-flood-detection",
    description: "Monitor and detect click fraud patterns"
  },
  {
    id: "click-session",
    name: "Click Session",
    icon: Search,
    href: "/istools/click-session",
    description: "Search and view click session data"
  },
  {
    id: "refresh-status",
    name: "Refresh Status",
    icon: RefreshCw,
    href: "/istools/refresh-status",
    description: "View summary refresh data status"
  },

];

export function Sidebar({ className = "", navigationItems = defaultNavigationItems }: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const router = useRouter();
  const pathname = usePathname();
  const { signOut, authState } = useAuth();
  const { isOpen, isCollapsed, isMobile, toggleSidebar, toggleCollapse, closeSidebar } = useSidebar();
  
  // Always call the permission hooks (RTK Query handles caching)
  const { hasPermission: hasClickFloodPermission, loading: clickFloodPermissionLoading, refetch: refetchClickFlood } = usePermission(
    PERMISSIONS.CLICK_FLOOD.READ,
    { enabled: authState.isAuthenticated && !authState.loading }
  );
  const { hasPermission: hasClickSessionPermission, loading: clickSessionPermissionLoading, refetch: refetchClickSession } = usePermission(
    PERMISSIONS.CLICK_SESSION.VIEW,
    { enabled: authState.isAuthenticated && !authState.loading }
  );
  const { hasPermission: hasPostbackMonitoringPermission, loading: postbackMonitoringPermissionLoading, refetch: refetchPostbackMonitoring } = usePermission(
    PERMISSIONS.POSTBACK_MONITORING.VIEW,
    { enabled: authState.isAuthenticated && !authState.loading }
  );

  // Refetch permissions when authentication state becomes ready
  React.useEffect(() => {
    if (authState.isAuthenticated && !authState.loading) {
      refetchClickFlood();
      refetchClickSession();
      refetchPostbackMonitoring();
    }
  }, [authState.isAuthenticated, authState.loading, refetchClickFlood, refetchClickSession, refetchPostbackMonitoring]);

  React.useEffect(() => {
    if (isMobile && isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }


    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobile, isOpen]);

  const handleNavigation = (href: string) => {
    router.push(href);
    if (isMobile) {
      closeSidebar();
    }
  };

  const handleSignOut = () => {
    try {
      signOut();
      router.push('/sign-in');
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  // Filter navigation items based on permissions
  const permissionFilteredItems = useMemo(() => {
    // If user is not authenticated, hide all permission-based items
    if (!authState.isAuthenticated) {
      return navigationItems.filter(item => 
        item.id !== 'click-flood-detection' && item.id !== 'click-session' && item.id !== 'postback-monitoring'
      );
    }

    return navigationItems.filter(item => {
      if (item.id === 'click-flood-detection') {
        // Hide while loading or if permission not yet determined or explicitly false
        if (authState.loading || clickFloodPermissionLoading || hasClickFloodPermission !== true) {
          return false;
        }
        return true;
      }
      
      if (item.id === 'click-session') {
        // Hide while loading or if permission not yet determined or explicitly false
        if (authState.loading || clickSessionPermissionLoading || hasClickSessionPermission !== true) {
          return false;
        }
        return true;
      }

      if (item.id === 'postback-monitoring') {
        // Hide while loading or if permission not yet determined or explicitly false
        if (authState.loading || postbackMonitoringPermissionLoading || hasPostbackMonitoringPermission !== true) {
          return false;
        }
        return true;
      }
      
      return true;
    });
  }, [navigationItems, hasClickFloodPermission, hasClickSessionPermission, hasPostbackMonitoringPermission,
    clickFloodPermissionLoading, clickSessionPermissionLoading, postbackMonitoringPermissionLoading,
    authState.loading, authState.isAuthenticated]);

  const filteredItems = permissionFilteredItems.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* Mobile hamburger button - only show when sidebar is closed on mobile */}
      {!isOpen && (
        <button
          onClick={toggleSidebar}
          className="fixed top-4 left-4 z-50 p-3 rounded-lg bg-white shadow-lg border border-gray-200 md:hidden hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-all duration-200"
          aria-label="Open sidebar"
          aria-expanded={isOpen}
          aria-controls="sidebar-navigation"
        >
          <Menu className="h-5 w-5 text-gray-600" />
        </button>
      )}

      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 md:hidden transition-opacity duration-300" 
          onClick={toggleSidebar}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        id="sidebar-navigation"
        className={`
          fixed top-0 left-0 h-full bg-white border-r border-gray-200 z-40 transition-all duration-300 ease-in-out flex flex-col shadow-lg
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          ${isCollapsed ? "w-20" : "w-80"}
          md:translate-x-0
          ${className}
        `}
        role="navigation"
        aria-label="Main navigation"
        aria-hidden={!isOpen && isMobile}
      >
        {/* Header with logo and collapse button */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-white h-[81px]">
          {!isCollapsed && (
            <div className="flex items-center space-x-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/AT_logo.png"
                alt="AccessTrade Logo"
                className="h-8 w-auto"
              />
            </div>
          )}

          {/* Mobile close button - top right of sidebar */}
          <button
            onClick={closeSidebar}
            className="md:hidden p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-all duration-200"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5 text-gray-600" />
          </button>

          {/* Desktop collapse button */}
          <button
            onClick={toggleCollapse}
            className={`hidden md:flex rounded-md transition-all duration-200 ${
              isCollapsed ? '' : 'p-1.5 hover:bg-gray-100'
            }`}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={isCollapsed ? 'Expand sidebar (Ctrl+B)' : 'Collapse sidebar (Ctrl+B)'}
          >
            {isCollapsed ? (

              <img src="/logo-mini.svg" alt="Expand sidebar" className="h-6 w-auto" />
            ) : (
              <ChevronLeft className="h-4 w-4 text-gray-500" />
            )}
          </button>
        </div>

        {/* Search Bar */}
        {!isCollapsed && (
          <div className="px-4 py-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search navigation..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-md text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                aria-label="Search navigation items"
                role="searchbox"
                aria-describedby="search-description"
              />
              <div id="search-description" className="sr-only">
                Search through navigation menu items
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 px-3 py-2 overflow-y-auto" role="menu">
          <ul className="space-y-1">
            {filteredItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <li key={item.id} role="none">
                  <button
                    {...getTestId(`nav-${item.id}`)}
                    onClick={() => handleNavigation(item.href)}
                    className={`
                      w-full flex items-center space-x-3 px-3 py-2.5 rounded-md text-left transition-all duration-200 group relative
                      ${isActive
                        ? "bg-primary-50 text-primary-700 border-r-2 border-primary-500"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                      }
                      ${isCollapsed ? "justify-center px-2" : ""}
                    `}
                    title={isCollapsed ? item.name : undefined}
                    role="menuitem"
                    aria-current={isActive ? "page" : undefined}
                  >
                    <div className="flex items-center justify-center min-w-[24px]">
                      <Icon
                        className={`
                          h-5 w-5 flex-shrink-0
                          ${isActive 
                            ? "text-primary-600" 
                            : "text-gray-500 group-hover:text-gray-700"
                          }
                        `}
                      />
                    </div>
                    
                    {!isCollapsed && (
                      <div className="flex items-center justify-between w-full">
                        <div className="flex flex-col">
                          <span className={`text-sm ${isActive ? "font-medium" : "font-normal"}`}>
                            {item.name}
                          </span>
                          {item.description && (
                            <span className="text-xs text-gray-400 mt-0.5">
                              {item.description}
                            </span>
                          )}
                        </div>
                        {item.badge && (
                          <span className={`
                            px-2 py-0.5 text-xs font-medium rounded-full
                            ${isActive
                              ? "bg-primary-100 text-primary-700"
                              : "bg-gray-100 text-gray-600"
                            }
                          `}>
                            {item.badge}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Tooltip for collapsed state */}
                    {isCollapsed && (
                      <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 pointer-events-none">
                        {item.name}
                        {item.badge && (
                          <span className="ml-1.5 px-1 py-0.5 bg-gray-700 rounded-full text-[10px]">
                            {item.badge}
                          </span>
                        )}
                        <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-1.5 h-1.5 bg-gray-800 rotate-45" />
                      </div>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom section with logout */}
        <div className="mt-auto border-t border-gray-200 p-3">
          <button
            onClick={handleSignOut}
            className={`
              w-full flex items-center rounded-md text-left transition-all duration-200 group
              text-red-600 hover:bg-red-50 hover:text-red-700
              ${isCollapsed ? "justify-center p-2.5" : "space-x-3 px-3 py-2.5"}
            `}
            title={isCollapsed ? "Sign Out" : undefined}
            role="menuitem"
          >
            <div className="flex items-center justify-center min-w-[24px]">
              <LogOut className="h-5 w-5 flex-shrink-0 text-red-500 group-hover:text-red-600" />
            </div>
            
            {!isCollapsed && (
              <span className="text-sm">Sign Out</span>
            )}
            
            {/* Tooltip for collapsed state */}
            {isCollapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 pointer-events-none">
                Sign Out
                <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-1.5 h-1.5 bg-gray-800 rotate-45" />
              </div>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
