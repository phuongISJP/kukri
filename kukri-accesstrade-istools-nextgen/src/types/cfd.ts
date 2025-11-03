import {
  CFDConfigLevel,
  CFDStatusFilter,
  CFDActionType,
  CFDFormMode,
  CFDViewMode,
  CFDSortField,
  CFDDisplayLabel,
} from '@/constants/cfd';

export interface ClickFloodDetectionConfigRequest {
  configLevel: CFDConfigLevel;
  campaignId: number | null;
  siteIds: number[] | null;
  minuteThreshold: number;
  enableDetectMinute: boolean;
  hourThreshold: number;
  enableDetectHour: boolean;
  dayThreshold: number;
  enableDetectDay: boolean;
  enableNotification: boolean;
  emailRecipients: string[] | null;
}

export interface UpdateClickFloodConfigStatusRequest {
  cfcIds: number[];  
  status: boolean;   
}

export interface ClickFloodDetectionConfigApiResponse {
  id: number;
  configLevel: CFDConfigLevel;
  campaignId: number | null;
  siteIds: number[] | null;
  minuteThreshold: number;
  enableDetectMinute: boolean;
  hourThreshold: number;
  enableDetectHour: boolean;
  dayThreshold: number;
  enableDetectDay: boolean;
  enableNotification: boolean;
  emailRecipients: string | string[] | null;
  status?: boolean;
  createdOn?: string;
  createdBy?: string;
  updatedOn: string;
  updatedBy?: string | null;
}

export interface ClickFloodDetectionConfigResponse {
  id: number;
  configLevel: CFDConfigLevel;
  campaignId: number | null;
  siteIds: number[] | null;
  minuteThreshold: number;
  enableDetectMinute: boolean;
  hourThreshold: number;
  enableDetectHour: boolean;
  dayThreshold: number;
  enableDetectDay: boolean;
  enableNotification: boolean;
  emailRecipients: string[];
  status: boolean;
  updatedOn: string;
  createdOn?: string;
  createdBy?: string;
  updatedBy?: string | null;
}

export interface CFDConfiguration extends ClickFloodDetectionConfigResponse {
  createdBy?: string;
  name?: string;
  lastModified?: string;
  children?: number[];
}

export interface CFDConfigurationWithInheritance extends CFDConfiguration {
  inheritedThresholds: {
    minuteThreshold: { value: number | null; source: string; inherited: boolean; enabled: boolean };
    hourThreshold: { value: number | null; source: string; inherited: boolean; enabled: boolean };
    dayThreshold: { value: number | null; source: string; inherited: boolean; enabled: boolean };
  };
  inheritanceChain: number[];
  hasConflicts: boolean;
  isOrphaned: boolean;
}

export interface CFDConfigurationHierarchy {
  configuration: CFDConfigurationWithInheritance;
  children: CFDConfigurationHierarchy[];
  isExpanded: boolean;
  level: number;
}

export type CFDConfigurationsResponse = ClickFloodDetectionConfigResponse[];

export interface CFDConfigurationsResponseWrapper {
  data: CFDConfiguration[];
}

export interface CFDTableState {
  selectedConfigurations: Set<number>;
  expandedConfigurations: Set<number>;
  sortBy: CFDSortField;
  sortDirection: 'asc' | 'desc';
  viewMode: CFDViewMode;
  filter?: CFDFilters;
}

export interface BulkAction {
  type: CFDActionType;
  configurationIds: number[];
}

export interface CFDValidationResult {
  isValid: boolean;
  warnings: string[];
  conflicts: string[];
}

export type CFDConfigurationSource = CFDDisplayLabel;

export interface ThresholdSource {
  value: number | null;
  source: CFDConfigurationSource;
  inherited: boolean;
  configurationId?: string;
}

export interface CFDConfigurationsData {
  globalConfigurations: CFDConfiguration[];
  campaignConfigurations: CFDConfiguration[];
  siteConfigurations: CFDConfiguration[];
  orphanedConfigurations: CFDConfiguration[];
  conflictConfigurations: CFDConfiguration[];
}

export interface CFDFilters {
  configLevel?: CFDConfigLevel | CFDStatusFilter;
  campaignId?: string | null;
  siteIds?: string;
  status?: CFDStatusFilter;
}

export interface CFDConfigurationFormData {
  configLevel: CFDConfigLevel;
  campaignId: string | null;
  siteIds: string;
  minuteThreshold: string;
  enableDetectMinute: boolean;
  hourThreshold: string;
  enableDetectHour: boolean;
  dayThreshold: string;
  enableDetectDay: boolean;
  enableNotification: boolean;
  emailRecipients: string;
  status: boolean;
}

export interface CFDConfigurationFormErrors {
  campaignId?: string;
  siteIds?: string;
  minuteThreshold?: string;
  hourThreshold?: string;
  dayThreshold?: string;
  emailRecipients?: string;
}

export interface CFDConfigurationFormModalProps {
  open: boolean;
  onClose: () => void;
  mode: CFDFormMode;
  configuration?: CFDConfiguration | null;
  onSubmit: (configuration: Partial<CFDConfiguration>) => Promise<void>;
  allConfigurations?: CFDConfiguration[];
}

export type { CFDFormMode };
