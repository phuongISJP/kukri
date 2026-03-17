import { createFeatureSelector, createSelector } from '@ngrx/store';
import { reportFeatureKey, ReportState } from '../states/report.state';

export const selectReportState = createFeatureSelector<ReportState>(reportFeatureKey);

export const selectIsLoadingLargeReport = createSelector(
  selectReportState,
  (state: ReportState) => state.isLoadingLargeReport
);

export const selectCreativeReport = createSelector(
  selectReportState,
  (state: ReportState) => state.creativeReport
);

export const selectCreativeReportConditions = createSelector(
  selectReportState,
  (state: ReportState) => state.creativeReportConditions
);
