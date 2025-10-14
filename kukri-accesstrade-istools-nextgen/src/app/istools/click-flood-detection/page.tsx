import React from 'react';
import { promises as fs } from 'fs';
import path from 'path';
import { CFDRulesData } from '@/types/cfd';
import ClickFloodDetectionClient from '@/components/click-flood-detection/ClickFloodDetectionClient';
import { PageContainer } from '@/components/ui/PageContainer';
import { PageTitle } from '@/components/ui/PageTitle';

/**
 * Load CFD rules data from mock file
 * This is a server component, so we can read files directly
 *
 * Note: API integration is ready in CFDService, but temporarily using mock data
 */
async function getRulesData(): Promise<CFDRulesData> {
  const filePath = path.join(process.cwd(), 'public', 'mocks', 'rules.json');
  try {
    const fileContents = await fs.readFile(filePath, 'utf8');
    const rules = JSON.parse(fileContents);

    const rulesArray = Array.isArray(rules) ? rules : [];

    const globalRules = rulesArray.filter((rule: { config_level: string }) => rule.config_level === 'GLOBAL');
    const campaignRules = rulesArray.filter((rule: { config_level: string }) => rule.config_level === 'CAMPAIGN');
    const siteRules = rulesArray.filter((rule: { config_level: string }) => rule.config_level === 'CAMPAIGN_SITE');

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
      <PageTitle>Click Flood Detection</PageTitle>
      <ClickFloodDetectionClient rulesData={rulesData} />
    </PageContainer>
  );
}
