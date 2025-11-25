import { createAction, props } from '@ngrx/store';
import { ReportType } from '../../shared/constants/reports/common-report';

// Load filter preferences
export const loadFilterPreferences = createAction(
  '[Filter Preferences] Load Filter Preferences',
  props<{ reportType: ReportType }>()
);

export const loadFilterPreferencesSuccess = createAction(
  '[Filter Preferences] Load Filter Preferences Success',
  props<{ fieldNames: string[] }>()
);

export const loadFilterPreferencesFailure = createAction(
  '[Filter Preferences] Load Filter Preferences Failure',
  props<{ error: string }>()
);


export const updateFilterPreferences = createAction(
  '[Filter Preferences] Update Filter Preferences',
  props<{ reportType: ReportType; fieldNames: string[] }>()
);

export const updateFilterPreferencesSuccess = createAction(
  '[Filter Preferences] Update Filter Preferences Success',
  props<{ fieldNames: string[] }>()
);

export const updateFilterPreferencesFailure = createAction(
  '[Filter Preferences] Update Filter Preferences Failure',
  props<{ error: string }>()
);

export const deleteFilterPreferences = createAction(
  '[Filter Preferences] Delete Filter Preferences',
  props<{ reportType: ReportType }>()
);

export const deleteFilterPreferencesSuccess = createAction(
  '[Filter Preferences] Delete Filter Preferences Success'
);

export const deleteFilterPreferencesFailure = createAction(
  '[Filter Preferences] Delete Filter Preferences Failure',
  props<{ error: string }>()
);

export const clearFilterPreferences = createAction(
  '[Filter Preferences] Clear Filter Preferences'
);

export const clearFilterPreferencesSuccess = createAction(
  '[Filter Preferences] Clear Filter Preferences Success'
);

export const clearFilterPreferencesFailure = createAction(
  '[Filter Preferences] Clear Filter Preferences Failure',
  props<{ error: string }>()
);

export const initializeFromSessionStorage = createAction(
  '[Filter Preferences] Initialize From Session Storage',
  props<{ fieldNames: string[] }>()
);

export const updateSessionStorage = createAction(
  '[Filter Preferences] Update Session Storage',
  props<{ fieldNames: string[] }>()
);

export const clearSessionStorage = createAction(
  '[Filter Preferences] Clear Session Storage'
);

export const saveFilterPreferences = createAction(
  '[Filter Preferences] Save Filter Preferences',
  props<{ fieldNames: string[] }>()
);

export const saveFilterPreferencesSuccess = createAction(
  '[Filter Preferences] Save Filter Preferences Success',
  props<{ fieldNames: string[] }>()
);

export const saveFilterPreferencesFailure = createAction(
  '[Filter Preferences] Save Filter Preferences Failure',
  props<{ error: string }>()
);


export const clearFiltersButtonClicked = createAction(
  '[Filter Preferences] Clear Filters Button Clicked'
);

export const setShouldShowSaveFilter = createAction(
  '[Filter Preferences] Set Should Show Save Filter',
  props<{ shouldShow: boolean }>()
);