/**
 * Sidebar Tests
 * Tests sidebar component with navigation and responsive behavior
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { makeStore } from '@/store';
import { Sidebar, NavigationItem } from '../Sidebar';
import { useAuth } from '@/hooks/useAuth';
import { useSidebar } from '@/contexts/SidebarContext';
import { useRouter, usePathname } from 'next/navigation';

jest.mock('@/hooks/useAuth');
jest.mock('@/contexts/SidebarContext');
jest.mock('@/hooks/usePermission', () => ({
  usePermission: jest.fn(),
}));
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  usePathname: jest.fn(),
}));

// Mock the permission API
jest.mock('@/store/features/permission/permissionApi', () => ({
  permissionApi: {
    reducerPath: 'permissionApi',
    reducer: (state: any = {}) => state,
    middleware: (store: any) => (next: any) => (action: any) => next(action),
    endpoints: {},
    util: {},
  },
  useCheckPermissionQuery: jest.fn(() => ({
    data: true,
    isLoading: false,
    error: null,
    refetch: jest.fn(),
  })),
}));

import { usePermission } from '@/hooks/usePermission';

const mockUsePermission = usePermission as jest.MockedFunction<typeof usePermission>;

const mockUseAuth = useAuth as jest.MockedFunction<typeof useAuth>;
const mockUseSidebar = useSidebar as jest.MockedFunction<typeof useSidebar>;
const mockUseRouter = useRouter as jest.MockedFunction<typeof useRouter>;
const mockUsePathname = usePathname as jest.MockedFunction<typeof usePathname>;

const mockNavigationItems: NavigationItem[] = [
  {
    id: 'dashboard',
    name: 'Dashboard',
    icon: () => <div>DashboardIcon</div>,
    href: '/istools',
    description: 'Main dashboard',
  },
  {
    id: 'reports',
    name: 'Reports',
    icon: () => <div>ReportsIcon</div>,
    href: '/istools/reports',
    description: 'View reports',
    badge: '5',
  },
];

// Helper function to create render wrapper with Redux Provider
const createWrapper = () => {
  const store = makeStore();
  return ({ children }: { children: React.ReactNode }) => (
    <Provider store={store}>{children}</Provider>
  );
};

// Helper function to render with Redux Provider
const renderWithProviders = (ui: React.ReactElement) => {
  const Wrapper = createWrapper();
  return render(ui, { wrapper: Wrapper });
};

describe('Sidebar', () => {
  const mockPush = jest.fn();
  const mockSignOut = jest.fn();
  const mockToggleSidebar = jest.fn();
  const mockToggleCollapse = jest.fn();
  const mockCloseSidebar = jest.fn();
  const mockSetCollapsed = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    mockUsePermission.mockImplementation(() => ({
      hasPermission: true,
      loading: false,
      error: null,
      refetch: jest.fn(),
    }));

    mockUseRouter.mockReturnValue({
      push: mockPush,
      back: jest.fn(),
      forward: jest.fn(),
      refresh: jest.fn(),
      replace: jest.fn(),
      prefetch: jest.fn(),
    } as any);

    mockUsePathname.mockReturnValue('/istools');

    mockUseAuth.mockReturnValue({
      authState: {
        isAuthenticated: true,
        loading: false,
        user: null,
        accountId: null,
        userUid: null,
        secretKey: null,
        error: null,
      },
      signOut: mockSignOut,
      signIn: jest.fn(),
      authenticate: jest.fn(),
      superSignIn: jest.fn(),
      isSignedIn: jest.fn(() => true),
      generateAuthHeaders: jest.fn(),
      refreshAuth: jest.fn(),
    } as any);

    mockUseSidebar.mockReturnValue({
      isOpen: true,
      isCollapsed: false,
      isMobile: false,
      toggleSidebar: mockToggleSidebar,
      toggleCollapse: mockToggleCollapse,
      closeSidebar: mockCloseSidebar,
      openSidebar: jest.fn(),
      setCollapsed: mockSetCollapsed,
    });

    Object.defineProperty(document.body.style, 'overflow', {
      writable: true,
      value: '',
    });
  });

  describe('Rendering', () => {
    it('renders sidebar with navigation items', () => {
      
      // given
      // No setup required

      // when
renderWithProviders(<Sidebar navigationItems={mockNavigationItems

      // then
      // Add assertions here
    } />);
      expect(screen.getByText('Dashboard')).toBeInTheDocument();
      expect(screen.getByText('Reports')).toBeInTheDocument();
    });

    it('renders with default navigation items when none provided', () => {
      
      // given
      // No setup required

      // when
renderWithProviders(<Sidebar />);

      // then
      expect(screen.getByText('Dashboard')).toBeInTheDocument();
      expect(screen.getByText('Rank History Report')).toBeInTheDocument();
      expect(screen.getByText('Click Flood Detection')).toBeInTheDocument();
    
    });

    it('renders logo when not collapsed', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = renderWithProviders(<Sidebar />);
      const logo = container.querySelector('img[alt="AccessTrade Logo"]');
      expect(logo).toBeInTheDocument();
    });

    it('does not render full logo when collapsed', () => {
      
      // given
      // No setup required

      // when
mockUseSidebar.mockReturnValue({
        isOpen: true,
        isCollapsed: true,
        isMobile: false,
        toggleSidebar: mockToggleSidebar,
        toggleCollapse: mockToggleCollapse,
        closeSidebar: mockCloseSidebar,
        openSidebar: jest.fn(),
        setCollapsed: mockSetCollapsed,

      // then
      // Add assertions here

      });

      const { container } = renderWithProviders(<Sidebar />);
      const logo = container.querySelector('img[alt="AccessTrade Logo"]');
      expect(logo).not.toBeInTheDocument();
    });

    it('displays badge on navigation items', () => {
      
      // given
      // No setup required

      // when
renderWithProviders(<Sidebar navigationItems={mockNavigationItems

      // then
      // Add assertions here
    } />);
      expect(screen.getByText('5')).toBeInTheDocument();
    });

    it('displays item descriptions', () => {
      
      // given
      // No setup required

      // when
renderWithProviders(<Sidebar navigationItems={mockNavigationItems

      // then
      // Add assertions here
    } />);
      expect(screen.getByText('Main dashboard')).toBeInTheDocument();
      expect(screen.getByText('View reports')).toBeInTheDocument();
    });
  });

  describe('Navigation', () => {
    it('navigates to item href when clicked', () => {
      
      // given
      // No setup required

      // when
renderWithProviders(<Sidebar navigationItems={mockNavigationItems

      // then
      // Add assertions here
    } />);
      const dashboardButton = screen.getByText('Dashboard').closest('button');
      fireEvent.click(dashboardButton!);
      expect(mockPush).toHaveBeenCalledWith('/istools');
    });

    it('highlights active navigation item', () => {
      
      // given
      // No setup required

      // when
mockUsePathname.mockReturnValue('/istools/reports');
      renderWithProviders(<Sidebar navigationItems={mockNavigationItems

      // then
      // Add assertions here
    } />);
      
      const reportsButton = screen.getByText('Reports').closest('button');
      expect(reportsButton).toHaveClass('bg-primary-50', 'text-primary-700');
    });

    it('closes sidebar on mobile after navigation', () => {
      
      // given
      // No setup required

      // when
mockUseSidebar.mockReturnValue({
        isOpen: true,
        isCollapsed: false,
        isMobile: true,
        toggleSidebar: mockToggleSidebar,
        toggleCollapse: mockToggleCollapse,
        closeSidebar: mockCloseSidebar,
        openSidebar: jest.fn(),
        setCollapsed: mockSetCollapsed,

      // then
      // Add assertions here

      });

      renderWithProviders(<Sidebar navigationItems={mockNavigationItems} />);
      const dashboardButton = screen.getByText('Dashboard').closest('button');
      fireEvent.click(dashboardButton!);
      
      expect(mockPush).toHaveBeenCalledWith('/istools');
      expect(mockCloseSidebar).toHaveBeenCalled();
    });

    it('does not close sidebar on desktop after navigation', () => {
      
      // given
      // No setup required

      // when
renderWithProviders(<Sidebar navigationItems={mockNavigationItems

      // then
      // Add assertions here
    } />);
      const dashboardButton = screen.getByText('Dashboard').closest('button');
      fireEvent.click(dashboardButton!);
      
      expect(mockPush).toHaveBeenCalledWith('/istools');
      expect(mockCloseSidebar).not.toHaveBeenCalled();
    });
  });

  describe('Search Functionality', () => {
    it('renders search input', () => {
      
      // given
      // No setup required

      // when
renderWithProviders(<Sidebar navigationItems={mockNavigationItems

      // then
      // Add assertions here
    } />);
      expect(screen.getByPlaceholderText('Search navigation...')).toBeInTheDocument();
    });

    it('filters navigation items by name', () => {
      
      // given
      // No setup required

      // when
renderWithProviders(<Sidebar navigationItems={mockNavigationItems

      // then
      // Add assertions here
    } />);
      const searchInput = screen.getByPlaceholderText('Search navigation...');
      
      fireEvent.change(searchInput, { target: { value: 'Reports' } });
      
      expect(screen.getByText('Reports')).toBeInTheDocument();
      expect(screen.queryByText('Dashboard')).not.toBeInTheDocument();
    });

    it('filters navigation items by description', () => {
      
      // given
      // No setup required

      // when
renderWithProviders(<Sidebar navigationItems={mockNavigationItems

      // then
      // Add assertions here
    } />);
      const searchInput = screen.getByPlaceholderText('Search navigation...');
      
      fireEvent.change(searchInput, { target: { value: 'Main dashboard' } });
      
      expect(screen.getByText('Dashboard')).toBeInTheDocument();
      expect(screen.queryByText('Reports')).not.toBeInTheDocument();
    });

    it('shows all items when search is cleared', () => {
      
      // given
      // No setup required

      // when
renderWithProviders(<Sidebar navigationItems={mockNavigationItems

      // then
      // Add assertions here
    } />);
      const searchInput = screen.getByPlaceholderText('Search navigation...');
      
      fireEvent.change(searchInput, { target: { value: 'Reports' } });
      expect(screen.queryByText('Dashboard')).not.toBeInTheDocument();
      
      fireEvent.change(searchInput, { target: { value: '' } });
      expect(screen.getByText('Dashboard')).toBeInTheDocument();
      expect(screen.getByText('Reports')).toBeInTheDocument();
    });

    it('hides search when sidebar is collapsed', () => {
      
      // given
      // No setup required

      // when
mockUseSidebar.mockReturnValue({
        isOpen: true,
        isCollapsed: true,
        isMobile: false,
        toggleSidebar: mockToggleSidebar,
        toggleCollapse: mockToggleCollapse,
        closeSidebar: mockCloseSidebar,
        openSidebar: jest.fn(),
        setCollapsed: mockSetCollapsed,

      // then
      // Add assertions here

      });

      renderWithProviders(<Sidebar navigationItems={mockNavigationItems} />);
      expect(screen.queryByPlaceholderText('Search navigation...')).not.toBeInTheDocument();
    });
  });

  describe('Collapse/Expand', () => {
    it('calls toggleCollapse when collapse button clicked', () => {
      
      // given
      // No setup required

      // when
renderWithProviders(<Sidebar />);
      const collapseButton = screen.getByTitle(/Collapse sidebar/);
      fireEvent.click(collapseButton);

      // then
      expect(mockToggleCollapse).toHaveBeenCalled();
    
    });

    it('applies collapsed width class', () => {
      
      // given
      // No setup required

      // when
mockUseSidebar.mockReturnValue({
        isOpen: true,
        isCollapsed: true,
        isMobile: false,
        toggleSidebar: mockToggleSidebar,
        toggleCollapse: mockToggleCollapse,
        closeSidebar: mockCloseSidebar,
        openSidebar: jest.fn(),
        setCollapsed: mockSetCollapsed,

      // then
      // Add assertions here

      });

      const { container } = renderWithProviders(<Sidebar />);
      const sidebar = container.querySelector('aside');
      expect(sidebar).toHaveClass('w-20');
    });

    it('applies expanded width class', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = renderWithProviders(<Sidebar />);
      const sidebar = container.querySelector('aside');
      expect(sidebar).toHaveClass('w-80');
    });

    it('shows tooltips in collapsed state', () => {
      
      // given
      // No setup required

      // when
mockUseSidebar.mockReturnValue({
        isOpen: true,
        isCollapsed: true,
        isMobile: false,
        toggleSidebar: mockToggleSidebar,
        toggleCollapse: mockToggleCollapse,
        closeSidebar: mockCloseSidebar,
        openSidebar: jest.fn(),
        setCollapsed: mockSetCollapsed,

      // then
      // Add assertions here

      });

      renderWithProviders(<Sidebar navigationItems={mockNavigationItems} />);
      const dashboardButton = screen.getByRole('menuitem', { name: /Dashboard/i });
      expect(dashboardButton).toHaveAttribute('title', 'Dashboard');
    });
  });

  describe('Mobile Behavior', () => {
    it('shows hamburger menu when sidebar is closed on mobile', () => {
      
      // given
      // No setup required

      // when
mockUseSidebar.mockReturnValue({
        isOpen: false,
        isCollapsed: false,
        isMobile: true,
        toggleSidebar: mockToggleSidebar,
        toggleCollapse: mockToggleCollapse,
        closeSidebar: mockCloseSidebar,
        openSidebar: jest.fn(),
        setCollapsed: mockSetCollapsed,

      // then
      // Add assertions here

      });

      renderWithProviders(<Sidebar />);
      const hamburger = screen.getByLabelText('Open sidebar');
      expect(hamburger).toBeInTheDocument();
    });

    it('calls toggleSidebar when hamburger clicked', () => {
      
      // given
      // No setup required

      // when
mockUseSidebar.mockReturnValue({
        isOpen: false,
        isCollapsed: false,
        isMobile: true,
        toggleSidebar: mockToggleSidebar,
        toggleCollapse: mockToggleCollapse,
        closeSidebar: mockCloseSidebar,
        openSidebar: jest.fn(),
        setCollapsed: mockSetCollapsed,

      // then
      // Add assertions here

      });

      renderWithProviders(<Sidebar />);
      const hamburger = screen.getByLabelText('Open sidebar');
      fireEvent.click(hamburger);
      expect(mockToggleSidebar).toHaveBeenCalled();
    });

    it('shows overlay when sidebar is open on mobile', () => {
      
      // given
      // No setup required

      // when
mockUseSidebar.mockReturnValue({
        isOpen: true,
        isCollapsed: false,
        isMobile: true,
        toggleSidebar: mockToggleSidebar,
        toggleCollapse: mockToggleCollapse,
        closeSidebar: mockCloseSidebar,
        openSidebar: jest.fn(),
        setCollapsed: mockSetCollapsed,

      // then
      // Add assertions here

      });

      const { container } = renderWithProviders(<Sidebar />);
      const overlay = container.querySelector('.bg-black\\/40');
      expect(overlay).toBeInTheDocument();
    });

    it('calls toggleSidebar when overlay clicked', () => {
      
      // given
      // No setup required

      // when
mockUseSidebar.mockReturnValue({
        isOpen: true,
        isCollapsed: false,
        isMobile: true,
        toggleSidebar: mockToggleSidebar,
        toggleCollapse: mockToggleCollapse,
        closeSidebar: mockCloseSidebar,
        openSidebar: jest.fn(),
        setCollapsed: mockSetCollapsed,

      // then
      // Add assertions here

      });

      const { container } = renderWithProviders(<Sidebar />);
      const overlay = container.querySelector('.bg-black\\/40');
      fireEvent.click(overlay!);
      expect(mockToggleSidebar).toHaveBeenCalled();
    });

    it('shows close button on mobile', () => {
      
      // given
      // No setup required

      // when
mockUseSidebar.mockReturnValue({
        isOpen: true,
        isCollapsed: false,
        isMobile: true,
        toggleSidebar: mockToggleSidebar,
        toggleCollapse: mockToggleCollapse,
        closeSidebar: mockCloseSidebar,
        openSidebar: jest.fn(),
        setCollapsed: mockSetCollapsed,

      // then
      // Add assertions here

      });

      renderWithProviders(<Sidebar />);
      const closeButton = screen.getByLabelText('Close sidebar');
      expect(closeButton).toBeInTheDocument();
    });

    it('calls closeSidebar when mobile close button clicked', () => {
      
      // given
      // No setup required

      // when
mockUseSidebar.mockReturnValue({
        isOpen: true,
        isCollapsed: false,
        isMobile: true,
        toggleSidebar: mockToggleSidebar,
        toggleCollapse: mockToggleCollapse,
        closeSidebar: mockCloseSidebar,
        openSidebar: jest.fn(),
        setCollapsed: mockSetCollapsed,

      // then
      // Add assertions here

      });

      renderWithProviders(<Sidebar />);
      const closeButton = screen.getByLabelText('Close sidebar');
      fireEvent.click(closeButton);
      expect(mockCloseSidebar).toHaveBeenCalled();
    });

    it('prevents body scroll when sidebar is open on mobile', () => {
      
      // given
      // No setup required

      // when
mockUseSidebar.mockReturnValue({
        isOpen: true,
        isCollapsed: false,
        isMobile: true,
        toggleSidebar: mockToggleSidebar,
        toggleCollapse: mockToggleCollapse,
        closeSidebar: mockCloseSidebar,
        openSidebar: jest.fn(),
        setCollapsed: mockSetCollapsed,

      // then
      // Add assertions here

      });

      renderWithProviders(<Sidebar />);
      expect(document.body.style.overflow).toBe('hidden');
    });

    it('restores body scroll when sidebar is closed on mobile', () => {
      
      // given
      // No setup required

      // when
mockUseSidebar.mockReturnValue({
        isOpen: false,
        isCollapsed: false,
        isMobile: true,
        toggleSidebar: mockToggleSidebar,
        toggleCollapse: mockToggleCollapse,
        closeSidebar: mockCloseSidebar,
        openSidebar: jest.fn(),
        setCollapsed: mockSetCollapsed,

      // then
      // Add assertions here

      });

      renderWithProviders(<Sidebar />);
      expect(document.body.style.overflow).toBe('unset');
    });
  });

  describe('Sign Out', () => {
    it('renders sign out button', () => {
      
      // given
      // No setup required

      // when
renderWithProviders(<Sidebar />);

      // then
      expect(screen.getByText('Sign Out')).toBeInTheDocument();
    
    });

    it('calls signOut and navigates to sign-in page', () => {
      
      // given
      // No setup required

      // when
renderWithProviders(<Sidebar />);
      const signOutButton = screen.getByText('Sign Out').closest('button');
      fireEvent.click(signOutButton!);
      

      // then
      expect(mockSignOut).toHaveBeenCalled();
      expect(mockPush).toHaveBeenCalledWith('/sign-in');
    
    });

    it('handles signOut error gracefully', () => {
      
      // given
      // No setup required

      // when
const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();
      mockSignOut.mockImplementation(() => {
        throw new Error('Sign out failed');

      // then
      // Add assertions here
    
      });

      renderWithProviders(<Sidebar />);
      const signOutButton = screen.getByText('Sign Out').closest('button');
      
      expect(() => fireEvent.click(signOutButton!)).not.toThrow();
      expect(consoleErrorSpy).toHaveBeenCalledWith('Sign out error:', expect.any(Error));
      
      consoleErrorSpy.mockRestore();
    });
  });

  describe('Accessibility', () => {
    it('has proper ARIA labels', () => {
      
      // given
      // No setup required

      // when
renderWithProviders(<Sidebar />);

      // then
      expect(screen.getByRole('navigation')).toHaveAttribute('aria-label', 'Main navigation');
    
    });

    it('has proper ARIA attributes for sidebar', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = renderWithProviders(<Sidebar />);
      const sidebar = container.querySelector('#sidebar-navigation');
      expect(sidebar).toHaveAttribute('aria-label', 'Main navigation');
      expect(sidebar).toHaveAttribute('aria-hidden', 'false');
    });

    it('sets aria-hidden on sidebar when closed on mobile', () => {
      
      // given
      // No setup required

      // when
mockUseSidebar.mockReturnValue({
        isOpen: false,
        isCollapsed: false,
        isMobile: true,
        toggleSidebar: mockToggleSidebar,
        toggleCollapse: mockToggleCollapse,
        closeSidebar: mockCloseSidebar,
        openSidebar: jest.fn(),
        setCollapsed: mockSetCollapsed,

      // then
      // Add assertions here

      });

      const { container } = renderWithProviders(<Sidebar />);
      const sidebar = container.querySelector('#sidebar-navigation');
      expect(sidebar).toHaveAttribute('aria-hidden', 'true');
    });

    it('sets aria-current on active navigation item', () => {
      
      // given
      // No setup required

      // when
mockUsePathname.mockReturnValue('/istools');
      renderWithProviders(<Sidebar navigationItems={mockNavigationItems

      // then
      // Add assertions here
    } />);
      
      const dashboardButton = screen.getByText('Dashboard').closest('button');
      expect(dashboardButton).toHaveAttribute('aria-current', 'page');
    });

    it('has proper role attributes', () => {
      
      // given
      // No setup required

      // when
renderWithProviders(<Sidebar navigationItems={mockNavigationItems

      // then
      // Add assertions here
    } />);
      const dashboardButton = screen.getByText('Dashboard').closest('button');
      expect(dashboardButton).toHaveAttribute('role', 'menuitem');
    });

    it('search input has proper ARIA attributes', () => {
      
      // given
      // No setup required

      // when
renderWithProviders(<Sidebar />);
      const searchInput = screen.getByPlaceholderText('Search navigation...');

      // then
      expect(searchInput).toHaveAttribute('role', 'searchbox');
      expect(searchInput).toHaveAttribute('aria-describedby', 'search-description');
    
    });
  });

  describe('Custom Props', () => {
    it('applies custom className', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = renderWithProviders(<Sidebar className="custom-sidebar" />);
      const sidebar = container.querySelector('aside');
      expect(sidebar).toHaveClass('custom-sidebar');
    });

    it('uses custom navigation items', () => {
      // given
      const customItems: NavigationItem[] = [
        {
          id: 'custom',
          name: 'Custom Page',
          icon: () => <div>CustomIcon</div>,
          href: '/custom',
        },
      ];

      // when
      renderWithProviders(<Sidebar navigationItems={customItems} />);

      // then
      expect(screen.getByText('Custom Page')).toBeInTheDocument();
      expect(screen.queryByText('Dashboard')).not.toBeInTheDocument();
    });
  });

  describe('Permission-Based Item Filtering', () => {
    it('SHOULD hide postback monitoring WHEN user lacks permission', () => {
      // given
      mockUsePermission.mockImplementation((permission: string) => {
        if (permission === 'postback_summary:view') {
          return {
            hasPermission: false,
            loading: false,
            error: null,
            refetch: jest.fn(),
          };
        }
        return {
          hasPermission: true,
          loading: false,
          error: null,
          refetch: jest.fn(),
        };
      });

      // when
      renderWithProviders(<Sidebar />);

      // then
      expect(screen.queryByText('Postback Monitoring')).not.toBeInTheDocument();
      expect(screen.getByText('Dashboard')).toBeInTheDocument();
    });

    it('SHOULD show postback monitoring WHEN user has permission', () => {
      // given
      mockUsePermission.mockImplementation(() => ({
        hasPermission: true,
        loading: false,
        error: null,
        refetch: jest.fn(),
      }));

      // when
      renderWithProviders(<Sidebar />);

      // then
      expect(screen.getByText('Postback Monitoring')).toBeInTheDocument();
    });

    it('SHOULD hide postback monitoring WHEN permission is loading', () => {
      // given
      mockUsePermission.mockImplementation((permission: string) => {
        if (permission === 'postback_summary:view') {
          return {
            hasPermission: null,
            loading: true,
            error: null,
            refetch: jest.fn(),
          };
        }
        return {
          hasPermission: true,
          loading: false,
          error: null,
          refetch: jest.fn(),
        };
      });

      // when
      renderWithProviders(<Sidebar />);

      // then
      expect(screen.queryByText('Postback Monitoring')).not.toBeInTheDocument();
    });

    it('SHOULD hide postback monitoring WHEN user is not authenticated', () => {
      // given
      mockUseAuth.mockReturnValue({
        authState: {
          isAuthenticated: false,
          loading: false,
          user: null,
          accountId: null,
          userUid: null,
          secretKey: null,
          error: null,
        },
        signOut: mockSignOut,
        signIn: jest.fn(),
        authenticate: jest.fn(),
        superSignIn: jest.fn(),
        isSignedIn: jest.fn(() => false),
        generateAuthHeaders: jest.fn(),
        refreshAuth: jest.fn(),
      } as any);

      // when
      renderWithProviders(<Sidebar />);

      // then
      expect(screen.queryByText('Postback Monitoring')).not.toBeInTheDocument();
      expect(screen.queryByText('Click Flood Detection')).not.toBeInTheDocument();
      expect(screen.queryByText('Click Session')).not.toBeInTheDocument();
      expect(screen.getByText('Dashboard')).toBeInTheDocument();
    });

    it('SHOULD hide click flood detection WHEN user lacks permission', () => {
      // given
      mockUsePermission.mockImplementation((permission: string) => {
        if (permission === 'click_flood:read') {
          return {
            hasPermission: false,
            loading: false,
            error: null,
            refetch: jest.fn(),
          };
        }
        return {
          hasPermission: true,
          loading: false,
          error: null,
          refetch: jest.fn(),
        };
      });

      // when
      renderWithProviders(<Sidebar />);

      // then
      expect(screen.queryByText('Click Flood Detection')).not.toBeInTheDocument();
    });

    it('SHOULD hide click session WHEN user lacks permission', () => {
      // given
      mockUsePermission.mockImplementation((permission: string) => {
        if (permission === 'click_session:view') {
          return {
            hasPermission: false,
            loading: false,
            error: null,
            refetch: jest.fn(),
          };
        }
        return {
          hasPermission: true,
          loading: false,
          error: null,
          refetch: jest.fn(),
        };
      });

      // when
      renderWithProviders(<Sidebar />);

      // then
      expect(screen.queryByText('Click Session')).not.toBeInTheDocument();
    });
  });
});



