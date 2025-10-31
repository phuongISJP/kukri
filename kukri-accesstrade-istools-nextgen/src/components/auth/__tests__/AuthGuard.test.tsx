/**
 * AuthGuard Tests
 * Testing conditional rendering based on authentication status
 */

import React from 'react';
import {render, screen} from '@testing-library/react';
import AuthGuard, {RequireAuth, RequireGuest} from '../AuthGuard';
import {useAuth} from '@/hooks/useAuth';


jest.mock('@/hooks/useAuth');

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(() => ({
    replace: jest.fn(),
    push: jest.fn(),
  })),
  useSearchParams: jest.fn(() => ({
    get: jest.fn(() => null),
  })),
}));

jest.mock('@/components/ui/tailwind', () => ({
  LoadingSpinner: ({ message }: { message?: string }) => (
    <div data-testid="loading-spinner">{message || 'Loading...'}</div>
  ),
}));

describe('AuthGuard', () => {
  const mockUseAuth = useAuth as jest.MockedFunction<typeof useAuth>;

  beforeEach(() => {
    jest.clearAllMocks();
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
        <AuthGuard>
          <div>Protected Content</div>
        </AuthGuard>
      );

      // then
      expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
      expect(screen.getByText('Checking authentication...')).toBeInTheDocument();
      expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
    });

    it('SHOULD show custom fallback WHEN auth is loading and fallback provided WHEN condition is met', () => {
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
        <AuthGuard fallback={customFallback}>
          <div>Protected Content</div>
        </AuthGuard>
      );

      // then
      expect(screen.getByText('Custom Loading...')).toBeInTheDocument();
      expect(screen.queryByTestId('loading-spinner')).not.toBeInTheDocument();
    });
  });

  describe('Authentication required (default)', () => {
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
        <AuthGuard>
          <div>Protected Content</div>
        </AuthGuard>
      );

      // then
      expect(screen.getByText('Protected Content')).toBeInTheDocument();
    });

    it('SHOULD not render children WHEN user is not authenticated WHEN condition is met', () => {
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
        <AuthGuard>
          <div>Protected Content</div>
        </AuthGuard>
      );

      // then
      expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
    });

    it('SHOULD show custom fallback WHEN user is not authenticated and fallback provided WHEN condition is met', () => {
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

      const customFallback = <div>Please sign in</div>;

      // when
      render(
        <AuthGuard fallback={customFallback}>
          <div>Protected Content</div>
        </AuthGuard>
      );

      // then
      expect(screen.getByText('Please sign in')).toBeInTheDocument();
      expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
    });
  });

  describe('Guest only (requireAuth=false)', () => {
    it('SHOULD render children WHEN user is not authenticated WHEN condition is met', () => {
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
        <AuthGuard requireAuth={false}>
          <div>Guest Content</div>
        </AuthGuard>
      );

      // then
      expect(screen.getByText('Guest Content')).toBeInTheDocument();
    });

    it('SHOULD not render children WHEN user is authenticated and requireAuth is false WHEN condition is met', () => {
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
        <AuthGuard requireAuth={false}>
          <div>Guest Content</div>
        </AuthGuard>
      );

      // then
      expect(screen.queryByText('Guest Content')).not.toBeInTheDocument();
      expect(screen.getByText('Redirecting...')).toBeInTheDocument();
    });
  });

  describe('Edge cases', () => {
    it('SHOULD handle isSignedIn function returning false even when isAuthenticated is true WHEN condition is met', () => {
      // given - partial authentication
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
        <AuthGuard>
          <div>Protected Content</div>
        </AuthGuard>
      );

      // then
      expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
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
        <AuthGuard>
          {null}
        </AuthGuard>
      );

      // then - should not throw
      expect(document.body).toBeInTheDocument();
    });
  });

  describe('RequireAuth helper component', () => {
    it('SHOULD render children WHEN authenticated WHEN condition is met', () => {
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
        <RequireAuth>
          <div>Auth Required Content</div>
        </RequireAuth>
      );

      // then
      expect(screen.getByText('Auth Required Content')).toBeInTheDocument();
    });

    it('SHOULD show fallback WHEN not authenticated WHEN condition is met', () => {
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

      const fallback = <div>Sign in required</div>;

      // when
      render(
        <RequireAuth fallback={fallback}>
          <div>Auth Required Content</div>
        </RequireAuth>
      );

      // then
      expect(screen.getByText('Sign in required')).toBeInTheDocument();
      expect(screen.queryByText('Auth Required Content')).not.toBeInTheDocument();
    });
  });

  describe('RequireGuest helper component', () => {
    it('SHOULD render children WHEN not authenticated WHEN condition is met', () => {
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
        <RequireGuest>
          <div>Guest Only Content</div>
        </RequireGuest>
      );

      // then
      expect(screen.getByText('Guest Only Content')).toBeInTheDocument();
    });

    it('SHOULD not render children and show redirecting message WHEN authenticated WHEN condition is met', () => {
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
        <RequireGuest>
          <div>Guest Only Content</div>
        </RequireGuest>
      );

      // then
      expect(screen.queryByText('Guest Only Content')).not.toBeInTheDocument();
      expect(screen.getByText('Redirecting...')).toBeInTheDocument();
    });

    it('SHOULD show fallback WHEN loading WHEN condition is met', () => {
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

      const fallback = <div>Loading guests...</div>;

      // when
      render(
        <RequireGuest fallback={fallback}>
          <div>Guest Only Content</div>
        </RequireGuest>
      );

      // then
      expect(screen.getByText('Loading guests...')).toBeInTheDocument();
      expect(screen.queryByText('Guest Only Content')).not.toBeInTheDocument();
    });
  });
});
