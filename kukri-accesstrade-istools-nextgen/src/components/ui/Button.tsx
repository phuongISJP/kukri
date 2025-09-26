import React from 'react';
import { Button } from '@/components/ui/tailwind';

interface CustomButtonProps {
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  loading?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  style?: React.CSSProperties;
}

export const TailwindButton: React.FC<CustomButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled = false,
  children,
  onClick,
  type = 'button',
  className,
  style
}) => {
  const getVariant = () => {
    switch (variant) {
      case 'primary':
      case 'success':
        return 'default' as const;
      case 'danger':
        return 'destructive' as const;
      case 'secondary':
      default:
        return 'secondary' as const;
    }
  };

  return (
    <Button
      variant={getVariant()}
      size={size}
      loading={loading}
      disabled={disabled || loading}
      onClick={onClick}
      className={className}
      style={style}
      type={type}
      block={fullWidth}
    >
      {children}
    </Button>
  );
};
