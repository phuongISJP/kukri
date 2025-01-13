import { createAction, props } from '@ngrx/store';

export const updateIsLoadingLargeReport = createAction(
  '[Report] Update Is Loading Large Report',
  props<{ isLoadingLargeReport: boolean }>(),
);

export const updateIsLoadedReport = createAction(
  '[Report] Update Is Loaded Report',
  props<{ isLoadedReport: boolean }>(),
);
