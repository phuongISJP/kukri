import { createFeatureSelector, createSelector } from '@ngrx/store';
import { filterPreferencesFeatureKey, FilterPreferencesState } from '../states/filter-preferences.state';

export const selectFilterPreferencesState = createFeatureSelector<FilterPreferencesState>(
  filterPreferencesFeatureKey
);

export const selectFieldNames = createSelector(
  selectFilterPreferencesState,
  (state: FilterPreferencesState) => state.fieldNames
);

export const selectIsLoading = createSelector(
  selectFilterPreferencesState,
  (state: FilterPreferencesState) => state.isLoading
);

export const selectIsUpdating = createSelector(
  selectFilterPreferencesState,
  (state: FilterPreferencesState) => state.isUpdating
);

export const selectIsDeleting = createSelector(
  selectFilterPreferencesState,
  (state: FilterPreferencesState) => state.isDeleting
);

export const selectIsClearing = createSelector(
  selectFilterPreferencesState,
  (state: FilterPreferencesState) => state.isClearing
);

export const selectError = createSelector(
  selectFilterPreferencesState,
  (state: FilterPreferencesState) => state.error
);

export const selectLastUpdated = createSelector(
  selectFilterPreferencesState,
  (state: FilterPreferencesState) => state.lastUpdated
);

export const selectIsAnyOperationInProgress = createSelector(
  selectFilterPreferencesState,
  (state: FilterPreferencesState) => state.isLoading || state.isUpdating || state.isDeleting || state.isClearing
);


export const selectShouldShowSaveFilter = createSelector(
  selectFilterPreferencesState,
  (state: FilterPreferencesState) => state.shouldShowSaveFilter
);