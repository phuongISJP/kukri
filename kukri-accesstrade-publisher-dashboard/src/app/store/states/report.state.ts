export const reportFeatureKey = 'report';

export interface ReportState {
  isLoadingLargeReport: boolean;
  isLoadedReport: boolean;
}

export const initialState: ReportState = {
  isLoadingLargeReport: false,
  isLoadedReport: false,
};
