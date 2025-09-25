'use client';

import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import {
  Panel,
  Grid,
  Row,
  Col,
  Button,
  Divider,
  Stack,
  Text
} from '@/components/ui/tailwind';
import {
  ArrowRight
} from 'lucide-react';

export default function ISToolsPage() {
  const { authState } = useAuth();

  const heroStyle = {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    minHeight: '100vh',
    color: 'white'
  };

  const featureCardStyle = {
    background: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    height: '100%',
    border: '1px solid #e5e7eb'
  };

  const iconStyle = {
    width: '48px',
    height: '48px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '24px',
    color: 'white',
    marginBottom: '16px'
  };

  return (
    <div >
      <h1> Welcome to Istools Dashboard </h1>
    </div>
  );
}
