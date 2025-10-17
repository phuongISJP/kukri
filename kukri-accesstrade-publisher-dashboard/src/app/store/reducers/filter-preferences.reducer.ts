import { createReducer, on } from '@ngrx/store';
import * as FilterPreferencesActions from '../actions/filter-preferences.actions';
import { FilterPreferencesState, initialState } from '../states/filter-preferences.state';

const _filterPreferencesReducer = createReducer(
  initialState,

  on(FilterPreferencesActions.loadFilterPreferences, (state) => ({
    ...state,
    isLoading: true,
    error: null,
  })),

  on(FilterPreferencesActions.loadFilterPreferencesSuccess, (state, { fieldNames }) => ({
    ...state,
    fieldNames,
    isLoading: false,
    error: null,
    lastUpdated: new Date().toISOString(),
  })),

  on(FilterPreferencesActions.loadFilterPreferencesFailure, (state, { error }) => ({
    ...state,
    isLoading: false,
    error,
  })),

  on(FilterPreferencesActions.updateFilterPreferences, (state) => ({
    ...state,
    isUpdating: true,
    error: null,
  })),

  on(FilterPreferencesActions.updateFilterPreferencesSuccess, (state, { fieldNames }) => ({
    ...state,
    fieldNames,
    isUpdating: false,
    error: null,
    lastUpdated: new Date().toISOString(),
  })),

  on(FilterPreferencesActions.updateFilterPreferencesFailure, (state, { error }) => ({
    ...state,
    isUpdating: false,
    error,
  })),

  on(FilterPreferencesActions.deleteFilterPreferences, (state) => ({
    ...state,
    isDeleting: true,
    error: null,
  })),

  on(FilterPreferencesActions.deleteFilterPreferencesSuccess, (state) => ({
    ...state,
    fieldNames: [],
    isDeleting: false,
    error: null,
    lastUpdated: new Date().toISOString(),
  })),

  on(FilterPreferencesActions.deleteFilterPreferencesFailure, (state, { error }) => ({
    ...state,
    isDeleting: false,
    error,
  })),

  on(FilterPreferencesActions.clearFilterPreferences, (state) => ({
    ...state,
    isClearing: true,
    error: null,
  })),

  on(FilterPreferencesActions.clearFilterPreferencesSuccess, (state) => ({
    ...state,
    fieldNames: [],
    isClearing: false,
    error: null,
    lastUpdated: new Date().toISOString(),
  })),

  on(FilterPreferencesActions.clearFilterPreferencesFailure, (state, { error }) => ({
    ...state,
    isClearing: false,
    error,
  })),

  on(FilterPreferencesActions.initializeFromSessionStorage, (state, { fieldNames }) => ({
    ...state,
    fieldNames,
    lastUpdated: new Date().toISOString(),
  })),

  on(FilterPreferencesActions.updateSessionStorage, (state) => state),

  on(FilterPreferencesActions.clearSessionStorage, (state) => ({
    ...initialState,
  })),

  on(FilterPreferencesActions.saveFilterPreferences, (state) => ({
    ...state,
    isUpdating: true,
    error: null,
  })),

  on(FilterPreferencesActions.saveFilterPreferencesSuccess, (state, { fieldNames }) => ({
    ...state,
    fieldNames,
    isUpdating: false,
    error: null,
    lastUpdated: new Date().toISOString(),
  })),

  on(FilterPreferencesActions.saveFilterPreferencesFailure, (state, { error }) => ({
    ...state,
    isUpdating: false,
    error,
  })),

  on(FilterPreferencesActions.setShouldShowSaveFilter, (state, { shouldShow }) => ({
    ...state,
    shouldShowSaveFilter: shouldShow,
  })),
);

export function filterPreferencesReducer(state: FilterPreferencesState, action: any) {
  return _filterPreferencesReducer(state, action);
}
