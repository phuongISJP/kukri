'use client';

import React from 'react';
import ClickFloodDetectionClient from '@/components/click-flood-detection/ClickFloodDetectionClient';
import {PageContainer} from '@/components/ui/PageContainer';
import {PageTitle} from '@/components/ui/PageTitle';

export default function ClickFloodDetectionPage() {
  return (
    <PageContainer>
      <PageTitle>Click Flood Detection</PageTitle>
      <ClickFloodDetectionClient />
    </PageContainer>
  );
}
