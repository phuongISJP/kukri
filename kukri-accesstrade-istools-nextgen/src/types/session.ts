export interface AdditionalParameter {
  name: string;
  value: string;
}

export interface SessionData {
  sessionId: string;
  rk: string;
  creativeId: number;
  siteId: number;
  clickTime: string;
  additionalParameters: AdditionalParameter[];
}

export interface SessionSearchRequest {
  /** Array of session IDs with format: MD5(campaignId) + sessionId */
  ids: string[];
}

export type SessionSearchResponse = SessionData[];

export interface SessionFilterState {
  /** Campaign number for generating MD5 prefix */
  campaignNo: string;
  /** Session IDs entered by user (one per line) */
  sessionIds: string;
}

export interface SessionTableRow {
  uuid: string;
  rk: string;
  siteNo: number;
  bannerId: number;
  clickDate: string;
  additionalParameters: AdditionalParameter[];
  _original: SessionData;
}
