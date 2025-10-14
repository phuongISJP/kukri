export interface CFDRule {
  id: number;
  config_level: 'GLOBAL' | 'CAMPAIGN' | 'CAMPAIGN_SITE';
  campaign_id: number | null;
  site_id: number[] | null;
  threshold_minute: number | null;
  enable_detect_minute: boolean;
  threshold_hour: number | null;
  enable_detect_hour: boolean;
  threshold_day: number | null;
  enable_detect_day: boolean;
  status: boolean;
  email_recipients: string[];
  created_at: string;
  created_by: string;
  name?: string;
  lastModified?: string;
  children?: number[];
}

export interface CFDRuleWithInheritance extends CFDRule {
  inheritedThresholds: {
    minute: { value: number | null; source: string; inherited: boolean; enabled: boolean };
    hour: { value: number | null; source: string; inherited: boolean; enabled: boolean };
    day: { value: number | null; source: string; inherited: boolean; enabled: boolean };
  };
  inheritanceChain: number[];
  hasConflicts: boolean;
  isOrphaned: boolean;
}

export interface CFDRuleHierarchy {
  rule: CFDRuleWithInheritance;
  children: CFDRuleHierarchy[];
  isExpanded: boolean;
  level: number;
}

export interface CFDRulesResponse {
  data: CFDRule[];
}

export type ViewMode = 'group' | 'list';

export interface CFDTableState {
  selectedRules: Set<number>;
  expandedRules: Set<number>;
  sortBy: 'created_at' | 'config_level' | 'campaign_id' | 'site_id' | 'status' | 'lastModified';
  sortDirection: 'asc' | 'desc';
  viewMode: ViewMode;
  filter?: CFDFilters;
}

export interface BulkAction {
  type: 'enable' | 'disable';
  ruleIds: number[];
}

export interface CFDValidationResult {
  isValid: boolean;
  warnings: string[];
  conflicts: string[];
}

export type CFDRuleSource = 'Global' | 'Campaign' | 'Site-Specific';

export interface ThresholdSource {
  value: number | null;
  source: CFDRuleSource;
  inherited: boolean;
  ruleId?: string;
}

export interface CFDRulesData {
  globalRules: CFDRule[];
  campaignRules: CFDRule[];
  siteRules: CFDRule[];
  orphanedRules: CFDRule[];
  conflictRules: CFDRule[];
}

export interface CFDFilters {
  configLevel?: 'GLOBAL' | 'CAMPAIGN' | 'CAMPAIGN_SITE' | 'ALL';
  campaignId?: string | null;
  siteIds?: string;
  status?: 'ENABLE' | 'DISABLE' | 'ALL';
}

export interface CFDRuleFormData {
  config_level: 'GLOBAL' | 'CAMPAIGN' | 'CAMPAIGN_SITE';
  campaign_id: string | null;
  site_id: string;
  threshold_minute: string;
  enable_detect_minute: boolean;
  threshold_hour: string;
  enable_detect_hour: boolean;
  threshold_day: string;
  enable_detect_day: boolean;
  email_recipients: string;
  status: boolean;
}

export interface CFDRuleFormErrors {
  campaign_id?: string;
  site_id?: string;
  threshold_minute?: string;
  threshold_hour?: string;
  threshold_day?: string;
  email_recipients?: string;
}

export type CFDFormMode = 'create' | 'edit';

export interface CFDRuleFormModalProps {
  open: boolean;
  onClose: () => void;
  mode: CFDFormMode;
  rule?: CFDRule | null;
  onSubmit: (rule: Partial<CFDRule>) => Promise<void>;
  allRules?: CFDRule[];
}
