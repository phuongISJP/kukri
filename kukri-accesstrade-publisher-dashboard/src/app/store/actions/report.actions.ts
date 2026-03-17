import { createAction, props } from '@ngrx/store';
import { CreativeReport } from '../../shared/models/reports/creative-report/creative-report.model';

export const updateIsLoadingLargeReport = createAction(
  '[Report] Update Is Loading Large Report',
  props<{ isLoadingLargeReport: boolean }>(),
);

export const updateIsLoadedReport = createAction(
  '[Report] Update Is Loaded Report',
  props<{ isLoadedReport: boolean }>(),
);

export const setCreativeReport = createAction(
  '[Report] Set Creative Report',
  props<{ creativeReport: CreativeReport[]; conditions: string }>(),
);

export const clearCreativeReport = createAction(
  '[Report] Clear Creative Report',
);
