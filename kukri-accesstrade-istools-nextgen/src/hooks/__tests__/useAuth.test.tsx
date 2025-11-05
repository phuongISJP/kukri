/**
 * useAuth Hook Tests
 * Tests authentication hook that wraps AuthContext
 */

import {act, renderHook} from '@testing-library/react';
import {useAuth} from '../useAuth';
import {AuthProvider} from '@/contexts/AuthContext';

const mockPush = jest.fn();
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
    replace: jest.fn(),
    prefetch: jest.fn(),
    back: jest.fn(),
  }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => '/',
}));

jest.mock('@/services/AuthService', () => ({
  authService: {
    signIn: jest.fn(),
    signOut: jest.fn(),
    authenticate: jest.fn(),
    superSignIn: jest.fn(),
  },
}));

describe('useAuth', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
    mockPush.mockClear();
  });

  it('SHOULD throw error WHEN used outside AuthProvider WHEN condition is met', () => {
    // given
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});

    // when
    const renderHookOutsideProvider = () => {
      renderHook(() => useAuth());
    };

    // then
    expect(renderHookOutsideProvider).toThrow('useAuth must be used within an AuthProvider');
    consoleError.mockRestore();
  });

  it('SHOULD return auth context WHEN used within AuthProvider WHEN condition is met', () => {
    // given
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <AuthProvider>{children}</AuthProvider>
    );

    // when
    const { result } = renderHook(() => useAuth(), { wrapper });

    // then
    expect(result.current).toBeDefined();
    expect(result.current.authState).toBeDefined();
    expect(result.current.signIn).toBeInstanceOf(Function);
    expect(result.current.signOut).toBeInstanceOf(Function);
    expect(result.current.authenticate).toBeInstanceOf(Function);
    expect(result.current.superSignIn).toBeInstanceOf(Function);
    expect(result.current.isSignedIn).toBeInstanceOf(Function);
  });

  it('SHOULD start with unauthenticated state WHEN hook initializes WHEN condition is met', () => {
    // given
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <AuthProvider>{children}</AuthProvider>
    );

    // when
    const { result } = renderHook(() => useAuth(), { wrapper });

    // then
    expect(result.current.authState.isAuthenticated).toBe(false);
    expect(result.current.authState.user).toBeNull();
  });

  it('SHOULD navigate to sign-in page WHEN signOut is called WHEN condition is met', async () => {
    // given
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <AuthProvider>{children}</AuthProvider>
    );
    const { result } = renderHook(() => useAuth(), { wrapper });

    // when
    await act(async () => {
      result.current.signOut();
    });

    await new Promise(resolve => setTimeout(resolve, 0));

    // then
    expect(mockPush).toHaveBeenCalledWith('/sign-in');
  });

  it('SHOULD have isSignedIn method WHEN hook is used WHEN condition is met', () => {
    // given
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <AuthProvider>{children}</AuthProvider>
    );

    // when
    const { result } = renderHook(() => useAuth(), { wrapper });
    const signedIn = result.current.isSignedIn();

    // then
    expect(typeof signedIn).toBe('boolean');
    expect(signedIn).toBe(false);
  });

  it('SHOULD detect authentication from localStorage WHEN component mounts WHEN condition is met', async () => {
    // given
    localStorage.setItem('accountId', 'test-account');
    localStorage.setItem('userUid', 'test-uid');
    localStorage.setItem('secretKey', 'test-secret');
    localStorage.setItem('email', 'test@example.com');

    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <AuthProvider>{children}</AuthProvider>
    );

    // when
    const { result } = renderHook(() => useAuth(), { wrapper });

    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 50));
    });

    // then
    expect(result.current.authState.isAuthenticated).toBe(true);
    expect(result.current.authState.accountId).toBe('test-account');
    expect(result.current.authState.userUid).toBe('test-uid');
  });

  it('SHOULD provide generateAuthHeaders method WHEN hook is used WHEN condition is met', () => {
    // given
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <AuthProvider>{children}</AuthProvider>
    );

    // when
    const { result } = renderHook(() => useAuth(), { wrapper });

    // then
    expect(result.current.generateAuthHeaders).toBeInstanceOf(Function);
  });

  it('SHOULD provide refreshAuth method WHEN hook is used WHEN condition is met', () => {
    // given
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <AuthProvider>{children}</AuthProvider>
    );

    // when
    const { result } = renderHook(() => useAuth(), { wrapper });

    // then
    expect(result.current.refreshAuth).toBeInstanceOf(Function);
  });
});
