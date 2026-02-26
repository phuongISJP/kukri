export const REFRESH_STATUS = {
  PENDING: "pending",
  IN_PROGRESS: "in-progress",
  DONE: "done",
} as const;

export type RefreshStatus =
  (typeof REFRESH_STATUS)[keyof typeof REFRESH_STATUS];

export const PROCESSING_TYPE = {
  CLICK_LOG: "Click Log",
  CONVERSION_CONFIRMED: "Conversion Confirmed",
  CONVERSION_OCCURRED: "Conversion Occurred",
} as const;

export type ProcessingType =
  (typeof PROCESSING_TYPE)[keyof typeof PROCESSING_TYPE];

export interface MonthStatus {
  month: string; // "2026/01"
  yearMonth: string; // "202601"
  status: RefreshStatus;
  startTime?: string;
  endTime?: string;
}

export interface Summary {
  total: number;
  done: number;
  inProgress: number;
  pending: number;
  percentage: number;
}

export interface CurrentProcessing {
  type: string;
  month: string;
}

export interface RefreshStatusData {
  country: string;
  lastUpdated: string;
  conversionConfirmed: MonthStatus[];
  conversionOccurred: MonthStatus[];
  clickLog: MonthStatus[];
  summary: Summary;
  currentProcessing: CurrentProcessing | null;
}

export interface RefreshStatusResponse {
  success: boolean;
  data: RefreshStatusData;
}
