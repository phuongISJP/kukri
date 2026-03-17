import { CreativeReport } from '../../shared/models/reports/creative-report/creative-report.model';

export const reportFeatureKey = 'report';

export interface ReportState {
  isLoadingLargeReport: boolean;
  isLoadedReport: boolean;
  creativeReport: CreativeReport[] | null;
  creativeReportConditions: string | null;
}

export const initialState: ReportState = {
  isLoadingLargeReport: false,
  isLoadedReport: false,
  creativeReport: null,
  creativeReportConditions: null,
};
