import React, {ReactElement} from 'react';
import {render, RenderOptions} from '@testing-library/react';
import {AuthProvider} from '@/contexts/AuthContext';

/**
 * Custom render function that wraps components with necessary providers
 * Use this instead of RTL's render for components that need context
 */

interface AllProvidersProps {
  children: React.ReactNode;
}

const AllProviders = ({ children }: AllProvidersProps) => {
  return (
    <AuthProvider>
      {children}
    </AuthProvider>
  );
};

const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => render(ui, { wrapper: AllProviders, ...options });


export * from '@testing-library/react';


export { customRender as render };
