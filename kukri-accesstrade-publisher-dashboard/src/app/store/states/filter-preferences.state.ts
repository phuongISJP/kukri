export const filterPreferencesFeatureKey = 'filterPreferences';

export interface FilterPreferencesState {
  fieldNames: string[];
  isLoading: boolean;
  isUpdating: boolean;
  isDeleting: boolean;
  isClearing: boolean;
  error: string | null;
  lastUpdated: string | null;
}

export const initialState: FilterPreferencesState = {
  fieldNames: [],
  isLoading: false,
  isUpdating: false,
  isDeleting: false,
  isClearing: false,
  error: null,
  lastUpdated: null,
};
