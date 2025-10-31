export const CFD_CONFIG_LEVELS = {
  GLOBAL: 'GLOBAL',
  CAMPAIGN: 'CAMPAIGN',
  CAMPAIGN_SITE: 'CAMPAIGN_SITE',
} as const;

export type CFDConfigLevel = typeof CFD_CONFIG_LEVELS[keyof typeof CFD_CONFIG_LEVELS];

export const CFD_STATUS_FILTERS = {
  ALL: 'ALL',
  ENABLE: 'ENABLE',
  DISABLE: 'DISABLE',
} as const;

export type CFDStatusFilter = typeof CFD_STATUS_FILTERS[keyof typeof CFD_STATUS_FILTERS];

export const CFD_ACTION_TYPES = {
  ENABLE: 'enable',
  DISABLE: 'disable',
} as const;

export type CFDActionType = typeof CFD_ACTION_TYPES[keyof typeof CFD_ACTION_TYPES];

export const CFD_FORM_MODES = {
  CREATE: 'create',
  EDIT: 'edit',
} as const;

export type CFDFormMode = typeof CFD_FORM_MODES[keyof typeof CFD_FORM_MODES];

export const CFD_VIEW_MODES = {
  GROUP: 'group',
  LIST: 'list',
} as const;

export type CFDViewMode = typeof CFD_VIEW_MODES[keyof typeof CFD_VIEW_MODES];

export const CFD_SORT_FIELDS = {
  ID: 'id',
  UPDATED_ON: 'updatedOn',
  CONFIG_LEVEL: 'configLevel',
  CAMPAIGN_ID: 'campaignId',
  SITE_IDS: 'siteIds',
  STATUS: 'status',
  LAST_MODIFIED: 'lastModified',
} as const;

export type CFDSortField = typeof CFD_SORT_FIELDS[keyof typeof CFD_SORT_FIELDS];

export const CFD_GROUP_TYPES = {
  GLOBAL: 'global',
  CAMPAIGN: 'campaign',
  SITE: 'site',
} as const;

export type CFDGroupType = typeof CFD_GROUP_TYPES[keyof typeof CFD_GROUP_TYPES];

export const CFD_DISPLAY_LABELS = {
  GLOBAL: 'Global',
  CAMPAIGN: 'Campaign',
  SITE_SPECIFIC: 'Site-Specific',
} as const;

export type CFDDisplayLabel = typeof CFD_DISPLAY_LABELS[keyof typeof CFD_DISPLAY_LABELS];

export const CFD_THRESHOLD_FIELDS = {
  MINUTE: 'minuteThreshold',
  HOUR: 'hourThreshold',
  DAY: 'dayThreshold',
} as const;

export type CFDThresholdField = typeof CFD_THRESHOLD_FIELDS[keyof typeof CFD_THRESHOLD_FIELDS];

export const CFD_THRESHOLD_LIMITS = {
  MINUTE: {
    MAX: 1000000,
  },
  HOUR: {
    MAX: 10000000,
  },
  DAY: {
    MAX: 50000000,
  },
} as const;

export const CFD_PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [10, 20, 50, 100],
} as const;

export const CFD_FORM_STEPS = [
  { id: 0, title: 'Type', description: 'Select configuration level and target' },
  { id: 1, title: 'Thresholds', description: 'Configure detection thresholds' },
  { id: 2, title: 'Notifications', description: 'Set up email notifications' },
  { id: 3, title: 'Review', description: 'Review and confirm' },
] as const;

export const CFD_FORM_STEP_INDEX = {
  TYPE: 0,
  THRESHOLDS: 1,
  NOTIFICATIONS: 2,
  REVIEW: 3,
} as const;

export const CFD_STORAGE_KEYS = {
  FORM_DRAFT: 'cfd-rule-form-draft',
} as const;

export const CFD_DRAFT_NOTIFICATION_TIMEOUT = 5000;

export const CFD_DRAFT_AUTOSAVE_DELAY = 2000;

export const CFD_FORM_CONSTRAINTS = {
  MAX_SITE_IDS: 1000,
  MAX_SITE_IDS_IN_FILTER: 100,
  MIN_SITE_ID: 1,
  MAX_SITE_ID: 9999999,
} as const;