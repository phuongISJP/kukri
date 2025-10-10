import React from 'react';
import { promises as fs } from 'fs';
import path from 'path';
import { CFDRulesData } from '@/types/cfd';
import ClickFloodDetectionClient from '@/components/click-flood-detection/ClickFloodDetectionClient';
import { PageContainer } from '@/components/ui/PageContainer';
import { PageTitle } from '@/components/ui/PageTitle';

// This is a server component, so we can fetch data directly
async function getRulesData(): Promise<CFDRulesData> {
  const filePath = path.join(process.cwd(), 'public', 'mocks', 'rules.json');
  try {
    const fileContents = await fs.readFile(filePath, 'utf8');
    const response = JSON.parse(fileContents);
    
    // Transform the flat array into categorized rules
    const rules = response.data || [];
    
    const globalRules = rules.filter((rule: { config_level: string }) => rule.config_level === 'GLOBAL');
    const campaignRules = rules.filter((rule: { config_level: string }) => rule.config_level === 'CAMPAIGN');
    const siteRules = rules.filter((rule: { config_level: string }) => rule.config_level === 'CAMPAIGN_SITE');

    // For now, we'll treat all rules as non-orphaned and non-conflicting
    // In a real implementation, these would be calculated based on business logic
    const orphanedRules: never[] = [];
    const conflictRules: never[] = [];
    
    return {
      globalRules,
      campaignRules,
      siteRules,
      orphanedRules,
      conflictRules,
    };
  } catch (error) {
    console.error('Failed to read or parse mock data:', error);
    // Return empty structure in case of error
    return {
      globalRules: [],
      campaignRules: [],
      siteRules: [],
      orphanedRules: [],
      conflictRules: [],
    };
  }
}

export default async function ClickFloodDetectionPage() {
  const rulesData = await getRulesData();

  return (
    <PageContainer>
      <PageTitle>Click Flood Detection Rules</PageTitle>
      <ClickFloodDetectionClient rulesData={rulesData} />
    </PageContainer>
  );
}
