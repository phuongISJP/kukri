/**
 * SignInForm Component Tests
 * Tests authentication form functionality including validation and submission
 */

import React from 'react';
import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import SignInForm from '../SignInForm';
import {useAuth} from '@/hooks/useAuth';

jest.mock('@/hooks/useAuth');

const mockPush = jest.fn();
const mockSearchParamsGet = jest.fn();

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
    replace: jest.fn(),
    prefetch: jest.fn(),
    back: jest.fn(),
    forward: jest.fn(),
    refresh: jest.fn(),
  }),
  useSearchParams: () => ({
    get: mockSearchParamsGet,
  }),
}));

const mockUseAuth = useAuth as jest.MockedFunction<typeof useAuth>;

describe('SignInForm', () => {
  const mockSignIn = jest.fn();

  beforeEach(() => {
    jest.resetAllMocks();
    mockPush.mockClear();
    mockSearchParamsGet.mockClear();

    mockUseAuth.mockReturnValue({
      signIn: mockSignIn,
      authState: {
        isAuthenticated: false,
        user: null,
        accountId: null,
        userUid: null,
        secretKey: null,
        loading: false,
        error: null,
      },
      signOut: jest.fn(),
      authenticate: jest.fn(),
      superSignIn: jest.fn(),
      isSignedIn: jest.fn(),
      generateAuthHeaders: jest.fn(),
      refreshAuth: jest.fn(),
    });
  });

  describe('Component Rendering', () => {
    it('SHOULD render form with user ID and password inputs WHEN component mounts WHEN condition is met', () => {
      // when
      render(<SignInForm />);

      // then
      expect(screen.getByLabelText(/user id/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
    });

    it('SHOULD render password toggle button WHEN component mounts WHEN condition is met', () => {
      // when
      render(<SignInForm />);

      // then
      const toggleButton = screen.getByRole('button', { name: '' });
      expect(toggleButton).toBeInTheDocument();
    });

    it('SHOULD render sign in button as disabled WHEN form is empty WHEN condition is met', () => {
      // when
      render(<SignInForm />);

      // then
      const signInButton = screen.getByRole('button', { name: /sign in/i });
      expect(signInButton).toBeDisabled();
    });

    it('SHOULD display error message WHEN authState has error WHEN condition is met', () => {
      // given
      mockUseAuth.mockReturnValue({
        signIn: mockSignIn,
        authState: {
          isAuthenticated: false,
          user: null,
          accountId: null,
          userUid: null,
          secretKey: null,
          loading: false,
          error: 'Invalid credentials',
        },
        signOut: jest.fn(),
        authenticate: jest.fn(),
        superSignIn: jest.fn(),
        isSignedIn: jest.fn(),
        generateAuthHeaders: jest.fn(),
        refreshAuth: jest.fn(),
      });

      // when
      render(<SignInForm />);

      // then
      expect(screen.getByText('Invalid credentials')).toBeInTheDocument();
    });
  });

  describe('Form Input', () => {
    it('SHOULD update user ID input WHEN user types WHEN condition is met', () => {
      // given
      render(<SignInForm />);
      const userIdInput = screen.getByLabelText(/user id/i) as HTMLInputElement;

      // when
      fireEvent.change(userIdInput, { target: { value: 'testuser' } });

      // then
      expect(userIdInput.value).toBe('testuser');
    });

    it('SHOULD update password input WHEN user types WHEN condition is met', () => {
      // given
      render(<SignInForm />);
      const passwordInput = screen.getByLabelText(/password/i) as HTMLInputElement;

      // when
      fireEvent.change(passwordInput, { target: { value: 'testpass123' } });

      // then
      expect(passwordInput.value).toBe('testpass123');
    });

    it('SHOULD enable sign in button WHEN both fields are filled WHEN condition is met', () => {
      // given
      render(<SignInForm />);
      const userIdInput = screen.getByLabelText(/user id/i);
      const passwordInput = screen.getByLabelText(/password/i);
      const signInButton = screen.getByRole('button', { name: /sign in/i });

      // when
      fireEvent.change(userIdInput, { target: { value: 'testuser' } });
      fireEvent.change(passwordInput, { target: { value: 'testpass123' } });

      // then
      expect(signInButton).not.toBeDisabled();
    });

    it('SHOULD keep button disabled WHEN only user ID is filled WHEN condition is met', () => {
      // given
      render(<SignInForm />);
      const userIdInput = screen.getByLabelText(/user id/i);
      const signInButton = screen.getByRole('button', { name: /sign in/i });

      // when
      fireEvent.change(userIdInput, { target: { value: 'testuser' } });

      // then
      expect(signInButton).toBeDisabled();
    });

    it('SHOULD keep button disabled WHEN only password is filled WHEN condition is met', () => {
      // given
      render(<SignInForm />);
      const passwordInput = screen.getByLabelText(/password/i);
      const signInButton = screen.getByRole('button', { name: /sign in/i });

      // when
      fireEvent.change(passwordInput, { target: { value: 'testpass123' } });

      // then
      expect(signInButton).toBeDisabled();
    });
  });

  describe('Password Visibility', () => {
    it('SHOULD hide password by default WHEN component renders WHEN condition is met', () => {
      // when
      render(<SignInForm />);
      const passwordInput = screen.getByLabelText(/password/i) as HTMLInputElement;

      // then
      expect(passwordInput.type).toBe('password');
    });

    it('SHOULD show password WHEN toggle button is clicked WHEN condition is met', () => {
      // given
      render(<SignInForm />);
      const passwordInput = screen.getByLabelText(/password/i) as HTMLInputElement;
      const toggleButtons = screen.getAllByRole('button');
      const toggleButton = toggleButtons.find(btn => btn.getAttribute('type') === 'button');

      // when
      fireEvent.click(toggleButton!);

      // then
      expect(passwordInput.type).toBe('text');
    });

    it('SHOULD hide password again WHEN toggle button is clicked twice WHEN condition is met', () => {
      // given
      render(<SignInForm />);
      const passwordInput = screen.getByLabelText(/password/i) as HTMLInputElement;
      const toggleButtons = screen.getAllByRole('button');
      const toggleButton = toggleButtons.find(btn => btn.getAttribute('type') === 'button');

      // when
      fireEvent.click(toggleButton!);
      fireEvent.click(toggleButton!);

      // then
      expect(passwordInput.type).toBe('password');
    });
  });

  describe('Form Submission', () => {
    it('SHOULD call signIn WHEN form is submitted with valid data WHEN condition is met', async () => {
      // given
      mockSignIn.mockResolvedValue(undefined);
      render(<SignInForm />);
      const userIdInput = screen.getByLabelText(/user id/i);
      const passwordInput = screen.getByLabelText(/password/i);
      const signInButton = screen.getByRole('button', { name: /sign in/i });

      // when
      fireEvent.change(userIdInput, { target: { value: 'testuser' } });
      fireEvent.change(passwordInput, { target: { value: 'testpass123' } });
      fireEvent.click(signInButton);

      // then
      await waitFor(() => {
        expect(mockSignIn).toHaveBeenCalledWith({
          id: 'testuser',
          password: 'testpass123',
        });
      });
    });

    it('SHOULD navigate to dashboard WHEN sign in succeeds WHEN condition is met', async () => {
      // given
      mockSignIn.mockResolvedValue(undefined);
      render(<SignInForm />);
      const userIdInput = screen.getByLabelText(/user id/i);
      const passwordInput = screen.getByLabelText(/password/i);
      const signInButton = screen.getByRole('button', { name: /sign in/i });

      // when
      fireEvent.change(userIdInput, { target: { value: 'testuser' } });
      fireEvent.change(passwordInput, { target: { value: 'testpass123' } });
      fireEvent.click(signInButton);

      // then
      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith('/istools');
      });
    });

    it('SHOULD navigate to returnUrl WHEN provided via prop WHEN condition is met', async () => {
      // given
      mockSignIn.mockResolvedValue(undefined);
      render(<SignInForm returnUrl="/custom-page" />);
      const userIdInput = screen.getByLabelText(/user id/i);
      const passwordInput = screen.getByLabelText(/password/i);
      const signInButton = screen.getByRole('button', { name: /sign in/i });

      // when
      fireEvent.change(userIdInput, { target: { value: 'testuser' } });
      fireEvent.change(passwordInput, { target: { value: 'testpass123' } });
      fireEvent.click(signInButton);

      // then
      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith('/custom-page');
      });
    });

    it('SHOULD navigate to returnUrl WHEN provided via URL params WHEN condition is met', async () => {
      // given
      mockSignIn.mockResolvedValue(undefined);
      mockSearchParamsGet.mockReturnValue('/rank-history-report');

      render(<SignInForm />);
      const userIdInput = screen.getByLabelText(/user id/i);
      const passwordInput = screen.getByLabelText(/password/i);
      const signInButton = screen.getByRole('button', { name: /sign in/i });

      // when
      fireEvent.change(userIdInput, { target: { value: 'testuser' } });
      fireEvent.change(passwordInput, { target: { value: 'testpass123' } });
      fireEvent.click(signInButton);

      // then
      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith('/rank-history-report');
      });
    });

    it('SHOULD show loading state WHEN form is submitting WHEN condition is met', async () => {
      // given
      mockSignIn.mockImplementation(() => new Promise(resolve => setTimeout(resolve, 100)));
      render(<SignInForm />);
      const userIdInput = screen.getByLabelText(/user id/i);
      const passwordInput = screen.getByLabelText(/password/i);
      const signInButton = screen.getByRole('button', { name: /sign in/i });

      // when
      fireEvent.change(userIdInput, { target: { value: 'testuser' } });
      fireEvent.change(passwordInput, { target: { value: 'testpass123' } });
      fireEvent.click(signInButton);

      // then
      expect(screen.getByText(/signing in/i)).toBeInTheDocument();
      expect(signInButton).toBeDisabled();
    });

    it('SHOULD disable inputs WHEN form is submitting WHEN condition is met', async () => {
      // given
      mockSignIn.mockImplementation(() => new Promise(resolve => setTimeout(resolve, 100)));
      render(<SignInForm />);
      const userIdInput = screen.getByLabelText(/user id/i) as HTMLInputElement;
      const passwordInput = screen.getByLabelText(/password/i) as HTMLInputElement;
      const signInButton = screen.getByRole('button', { name: /sign in/i });

      // when
      fireEvent.change(userIdInput, { target: { value: 'testuser' } });
      fireEvent.change(passwordInput, { target: { value: 'testpass123' } });
      fireEvent.click(signInButton);

      // then
      expect(userIdInput).toBeDisabled();
      expect(passwordInput).toBeDisabled();
    });

    it('SHOULD handle sign in error WHEN signIn fails WHEN condition is met', async () => {
      // given
      const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
      mockSignIn.mockImplementation(() => {
        throw new Error('Authentication failed');
      });
      mockSearchParamsGet.mockReturnValue(null);

      render(<SignInForm />);
      const userIdInput = screen.getByLabelText(/user id/i);
      const passwordInput = screen.getByLabelText(/password/i);
      const signInButton = screen.getByRole('button', { name: /sign in/i });

      // when
      fireEvent.change(userIdInput, { target: { value: 'testuser' } });
      fireEvent.change(passwordInput, { target: { value: 'wrongpass' } });
      fireEvent.click(signInButton);

      // then - wait for sign in to be called and error to be logged
      await waitFor(() => {
        expect(mockSignIn).toHaveBeenCalledWith({
          id: 'testuser',
          password: 'wrongpass'
        });
        expect(consoleError).toHaveBeenCalledWith('Sign in failed:', expect.any(Error));
      });

      expect(mockPush).not.toHaveBeenCalled();
      expect(signInButton).not.toBeDisabled();

      consoleError.mockRestore();
    });

    it('SHOULD not submit WHEN form is submitted with empty fields WHEN condition is met', () => {
      // given
      render(<SignInForm />);
      const form = screen.getByRole('button', { name: /sign in/i }).closest('form');

      // when
      fireEvent.submit(form!);

      // then
      expect(mockSignIn).not.toHaveBeenCalled();
    });
  });

  describe('Form Validation', () => {
    it('SHOULD have required attribute on user ID input WHEN condition is met', () => {
      // when
      render(<SignInForm />);
      const userIdInput = screen.getByLabelText(/user id/i);

      // then
      expect(userIdInput).toHaveAttribute('required');
    });

    it('SHOULD have required attribute on password input WHEN condition is met', () => {
      // when
      render(<SignInForm />);
      const passwordInput = screen.getByLabelText(/password/i);

      // then
      expect(passwordInput).toHaveAttribute('required');
    });
  });

  describe('Accessibility', () => {
    it('SHOULD have proper labels for inputs WHEN condition is met', () => {
      // when
      render(<SignInForm />);

      // then
      expect(screen.getByLabelText(/user id/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    });

    it('SHOULD have submit button type WHEN form is rendered WHEN condition is met', () => {
      // when
      render(<SignInForm />);
      const signInButton = screen.getByRole('button', { name: /sign in/i });

      // then
      expect(signInButton).toHaveAttribute('type', 'submit');
    });
  });

  describe('UI Elements', () => {
    it('SHOULD display portal name WHEN component renders WHEN condition is met', () => {
      // when
      render(<SignInForm />);

      // then
      expect(screen.getByText(/AccessTrade Istools - Internal Staff Portal/i)).toBeInTheDocument();
    });

    it('SHOULD show correct placeholder text WHEN form renders WHEN condition is met', () => {
      // when
      render(<SignInForm />);
      const userIdInput = screen.getByPlaceholderText(/enter your user id/i);
      const passwordInput = screen.getByPlaceholderText(/enter your password/i);

      // then
      expect(userIdInput).toBeInTheDocument();
      expect(passwordInput).toBeInTheDocument();
    });
  });
});
