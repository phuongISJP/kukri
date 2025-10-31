/**
 * ProtectedRoute Tests
 * Testing route protection and authentication-based redirects
 */

import React from 'react';
import {render, screen, waitFor} from '@testing-library/react';
import ProtectedRoute, {withAuth} from '../ProtectedRoute';
import {useAuth} from '@/hooks/useAuth';
import {usePathname, useRouter} from 'next/navigation';
import {AUTH_ROUTES} from '@/constants/auth';


jest.mock('@/hooks/useAuth');
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  usePathname: jest.fn(),
}));


jest.mock('@/components/ui/tailwind', () => ({
  LoadingSpinner: ({ message }: { message?: string }) => (
    <div data-testid="loading-spinner">{message || 'Loading...'}</div>
  ),
}));

describe('ProtectedRoute', () => {
  const mockUseAuth = useAuth as jest.MockedFunction<typeof useAuth>;
  const mockUseRouter = useRouter as jest.MockedFunction<typeof useRouter>;
  const mockUsePathname = usePathname as jest.MockedFunction<typeof usePathname>;
  const mockPush = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseRouter.mockReturnValue({ push: mockPush } as any);
    mockUsePathname.mockReturnValue('/current-path');
  });

  describe('Loading state', () => {
    it('SHOULD show loading spinner WHEN auth is loading WHEN condition is met', () => {
      // given
      mockUseAuth.mockReturnValue({
        authState: {
          isAuthenticated: false,
          loading: true,
          user: null,
          accountId: null,
          userUid: null,
          secretKey: null,
          error: null,
        },
        isSignedIn: jest.fn(() => false),
      } as any);

      // when
      render(
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      );

      // then
      expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
      expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
    });

    it('SHOULD show custom fallback WHEN loading and fallback provided WHEN condition is met', () => {
      // given
      mockUseAuth.mockReturnValue({
        authState: {
          loading: true,
          isAuthenticated: false,
          user: null,
          accountId: null,
          userUid: null,
          secretKey: null,
          error: null,
        },
        isSignedIn: jest.fn(() => false),
      } as any);

      const customFallback = <div>Custom Loading...</div>;

      // when
      render(
        <ProtectedRoute fallback={customFallback}>
          <div>Protected Content</div>
        </ProtectedRoute>
      );

      // then
      expect(screen.getByText('Custom Loading...')).toBeInTheDocument();
      expect(screen.queryByTestId('loading-spinner')).not.toBeInTheDocument();
    });
  });

  describe('Authenticated user', () => {
    it('SHOULD render children WHEN user is authenticated WHEN condition is met', () => {
      // given
      mockUseAuth.mockReturnValue({
        authState: {
          isAuthenticated: true,
          loading: false,
          user: { accountId: 'test', userUid: 'test' },
          accountId: 'test',
          userUid: 'test',
          secretKey: 'test',
          error: null,
        },
        isSignedIn: jest.fn(() => true),
      } as any);

      // when
      render(
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      );

      // then
      expect(screen.getByText('Protected Content')).toBeInTheDocument();
      expect(mockPush).not.toHaveBeenCalled();
    });

    it('SHOULD not redirect WHEN user is authenticated WHEN condition is met', () => {
      // given
      mockUseAuth.mockReturnValue({
        authState: {
          isAuthenticated: true,
          loading: false,
          user: { accountId: 'test', userUid: 'test' },
          accountId: 'test',
          userUid: 'test',
          secretKey: 'test',
          error: null,
        },
        isSignedIn: jest.fn(() => true),
      } as any);

      // when
      render(
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      );

      // then
      expect(mockPush).not.toHaveBeenCalled();
    });
  });

  describe('Unauthenticated user', () => {
    it('SHOULD redirect to sign-in WHEN user is not authenticated WHEN condition is met', async () => {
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
        isSignedIn: jest.fn(() => false),
      } as any);

      // when
      render(
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      );

      // then
      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith(
          `${AUTH_ROUTES.signIn}?returnUrl=%2Fcurrent-path`
        );
      });
      expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
    });

    it('SHOULD redirect to custom redirectTo path WHEN provided WHEN condition is met', async () => {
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
        isSignedIn: jest.fn(() => false),
      } as any);

      const customRedirect = '/custom-sign-in';

      // when
      render(
        <ProtectedRoute redirectTo={customRedirect}>
          <div>Protected Content</div>
        </ProtectedRoute>
      );

      // then
      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith(
          `${customRedirect}?returnUrl=%2Fcurrent-path`
        );
      });
    });

    it('SHOULD encode returnUrl properly WHEN path contains special characters WHEN condition is met', async () => {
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
        isSignedIn: jest.fn(() => false),
      } as any);

      mockUsePathname.mockReturnValue('/path/with spaces & special=chars');

      // when
      render(
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      );

      // then
      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith(
          `${AUTH_ROUTES.signIn}?returnUrl=${encodeURIComponent('/path/with spaces & special=chars')}`
        );
      });
    });

    it('SHOULD return null WHEN not authenticated and not loading WHEN condition is met', () => {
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
        isSignedIn: jest.fn(() => false),
      } as any);

      // when
      const { container } = render(
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      );

      // then
      expect(container.firstChild).toBeNull();
    });
  });

  describe('Edge cases', () => {
    it('SHOULD handle partial authentication correctly WHEN condition is met', async () => {
      // given - isAuthenticated true but isSignedIn returns false
      mockUseAuth.mockReturnValue({
        authState: {
          isAuthenticated: true,
          loading: false,
          user: { accountId: 'test', userUid: 'test' },
          accountId: 'test',
          userUid: null,
          secretKey: 'test',
          error: null,
        },
        isSignedIn: jest.fn(() => false),
      } as any);

      // when
      render(
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      );

      // then
      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith(
          `${AUTH_ROUTES.signIn}?returnUrl=%2Fcurrent-path`
        );
      });
      expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
    });

    it('SHOULD not redirect during loading state WHEN condition is met', () => {
      // given
      mockUseAuth.mockReturnValue({
        authState: {
          isAuthenticated: false,
          loading: true,
          user: null,
          accountId: null,
          userUid: null,
          secretKey: null,
          error: null,
        },
        isSignedIn: jest.fn(() => false),
      } as any);

      // when
      render(
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      );

      // then
      expect(mockPush).not.toHaveBeenCalled();
    });

    it('SHOULD update redirect when auth state changes WHEN condition is met', async () => {
      // given - initial loading state
      const { rerender } = render(
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      );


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
        isSignedIn: jest.fn(() => false),
      } as any);

      // when
      rerender(
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      );

      // then
      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith(
          `${AUTH_ROUTES.signIn}?returnUrl=%2Fcurrent-path`
        );
      });
    });

    it('SHOULD handle null children gracefully WHEN condition is met', () => {
      // given
      mockUseAuth.mockReturnValue({
        authState: {
          isAuthenticated: true,
          loading: false,
          user: { accountId: 'test', userUid: 'test' },
          accountId: 'test',
          userUid: 'test',
          secretKey: 'test',
          error: null,
        },
        isSignedIn: jest.fn(() => true),
      } as any);

      // when
      render(
        <ProtectedRoute>
          {null}
        </ProtectedRoute>
      );

      // then - should not throw
      expect(document.body).toBeInTheDocument();
    });
  });

  describe('withAuth HOC', () => {
    const TestComponent = ({ message }: { message: string }) => (
      <div>{message}</div>
    );

    it('SHOULD wrap component with ProtectedRoute WHEN authenticated WHEN condition is met', () => {
      // given
      mockUseAuth.mockReturnValue({
        authState: {
          isAuthenticated: true,
          loading: false,
          user: { accountId: 'test', userUid: 'test' },
          accountId: 'test',
          userUid: 'test',
          secretKey: 'test',
          error: null,
        },
        isSignedIn: jest.fn(() => true),
      } as any);

      const ProtectedComponent = withAuth(TestComponent);

      // when
      render(<ProtectedComponent message="HOC Protected Content" />);

      // then
      expect(screen.getByText('HOC Protected Content')).toBeInTheDocument();
    });

    it('SHOULD redirect WHEN not authenticated WHEN condition is met', async () => {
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
        isSignedIn: jest.fn(() => false),
      } as any);

      const ProtectedComponent = withAuth(TestComponent);

      // when
      render(<ProtectedComponent message="HOC Protected Content" />);

      // then
      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith(
          `${AUTH_ROUTES.signIn}?returnUrl=%2Fcurrent-path`
        );
      });
      expect(screen.queryByText('HOC Protected Content')).not.toBeInTheDocument();
    });

    it('SHOULD use custom options WHEN provided WHEN condition is met', async () => {
      // given - not authenticated state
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
        isSignedIn: jest.fn(() => false),
      } as any);

      const ProtectedComponent = withAuth(TestComponent, {
        fallback: <div>Custom HOC Loading...</div>,
        redirectTo: '/custom-auth',
      });

      // when - render with not authenticated
      render(<ProtectedComponent message="HOC Protected Content" />);

      // then - should redirect to custom path
      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith(
          `/custom-auth?returnUrl=%2Fcurrent-path`
        );
      });
    });

    it('SHOULD preserve component props through HOC WHEN condition is met', () => {
      // given
      mockUseAuth.mockReturnValue({
        authState: {
          isAuthenticated: true,
          loading: false,
          user: { accountId: 'test', userUid: 'test' },
          accountId: 'test',
          userUid: 'test',
          secretKey: 'test',
          error: null,
        },
        isSignedIn: jest.fn(() => true),
      } as any);

      interface ExtendedComponentProps {
        message: string;
        count: number;
        isActive: boolean;
      }

      const ExtendedComponent = ({ message, count, isActive }: ExtendedComponentProps) => (
        <div>
          <span>{message}</span>
          <span>{count}</span>
          <span>{isActive ? 'Active' : 'Inactive'}</span>
        </div>
      );

      const ProtectedComponent = withAuth(ExtendedComponent);

      // when
      render(
        <ProtectedComponent 
          message="Test Message" 
          count={42} 
          isActive={true} 
        />
      );

      // then
      expect(screen.getByText('Test Message')).toBeInTheDocument();
      expect(screen.getByText('42')).toBeInTheDocument();
      expect(screen.getByText('Active')).toBeInTheDocument();
    });
  });
});
