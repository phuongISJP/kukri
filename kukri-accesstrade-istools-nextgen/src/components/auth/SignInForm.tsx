'use client';

import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { AuthCredentials } from '@/types/auth';
import { Input, Button, Form, FormGroup } from '@/components/ui/tailwind';
import { AUTH_ROUTES } from '@/constants/auth';
import { getTestId } from '@/utils/testId';

interface SignInFormProps {
  returnUrl?: string;
}

export default function SignInForm({ returnUrl }: SignInFormProps) {
  const [credentials, setCredentials] = useState<AuthCredentials>({
    id: '',
    password: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { signIn, authState } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  const getReturnUrl = (): string => {
    if (returnUrl) return returnUrl;

    const urlFromParams = searchParams.get('returnUrl');
    if (urlFromParams) return urlFromParams;

    return AUTH_ROUTES.dashboard;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!credentials.id || !credentials.password) {
      return;
    }

    setIsSubmitting(true);

    try {
      await signIn(credentials);
      const destination = getReturnUrl();
      router.push(destination);
    } catch (error) {
      console.error('Sign in failed:', error);
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <Form className="mt-8 space-y-6" onSubmit={handleSubmit}>
      <div className="space-y-4">
        <FormGroup>
          <label htmlFor="id" className="block text-sm font-medium text-gray-700">
            User ID
          </label>
          <Input
            id="id"
            name="id"
            type="text"
            required
            placeholder="Enter your User ID"
            value={credentials.id}
            onChange={handleInputChange}
            disabled={isSubmitting}
            className="mt-1"
            {...getTestId('user-id-input')}
          />
        </FormGroup>

        <FormGroup>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">
            Password
          </label>
          <div className="relative mt-1">
            <Input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              required
              placeholder="Enter your password"
              value={credentials.password}
              onChange={handleInputChange}
              disabled={isSubmitting}
              className="pr-10"
              {...getTestId('password-input')}
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
              onClick={() => setShowPassword(!showPassword)}
              disabled={isSubmitting}
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5 text-gray-400" />
              ) : (
                <Eye className="h-5 w-5 text-gray-400" />
              )}
            </button>
          </div>
        </FormGroup>
      </div>

      {authState.error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative" role="alert">
          <span className="block sm:inline">{authState.error}</span>
        </div>
      )}

      <div>
        <Button
          type="submit"
          disabled={isSubmitting || !credentials.id || !credentials.password}
          loading={isSubmitting}
          block
          appearance="primary"
          size="lg"
          {...getTestId('sign-in-button')}
        >
          {isSubmitting ? 'Signing In...' : 'Sign In'}
        </Button>
      </div>

      <div className="text-center">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          AccessTrade Istools - Internal Staff Portal
        </p>
      </div>
    </Form>
  );
}
