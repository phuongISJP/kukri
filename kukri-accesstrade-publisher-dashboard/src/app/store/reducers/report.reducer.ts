import { createReducer, on } from '@ngrx/store';

import { updateIsLoadedReport, updateIsLoadingLargeReport } from '../actions/report.actions';
import { ReportState, initialState } from '../states/report.state';

const _reportReducer = createReducer(
  initialState,
  on(updateIsLoadingLargeReport, (state, payload) => ({
    ...state,
    isLoadingLargeReport: state.isLoadedReport ? false : payload.isLoadingLargeReport,
  })),
  on(updateIsLoadedReport, (state, payload) => ({
    ...state,
    isLoadedReport: payload.isLoadedReport,
  })),
);

export function reportReducer(state: ReportState, action: any) {
  return _reportReducer(state, action);
}
