'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { LoadingSpinner } from '@/components/ui/tailwind';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/istools');
  }, [router]);

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
  };

  const contentStyle: React.CSSProperties = {
    textAlign: 'center',
  };

  return (
    <div style={containerStyle}>
      <div style={contentStyle}>
        <LoadingSpinner size="md" message="Redirecting to AccessTrade Istools..." />
      </div>
    </div>
  );
}
