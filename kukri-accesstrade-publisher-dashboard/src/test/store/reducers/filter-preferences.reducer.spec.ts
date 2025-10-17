/**
 * Filter Preferences Reducer Tests
 * Tests for all filter preferences reducer actions
 */

import { filterPreferencesReducer } from '../../../app/store/reducers/filter-preferences.reducer';
import { FilterPreferencesState, initialState } from '../../../app/store/states/filter-preferences.state';
import * as FilterPreferencesActions from '../../../app/store/actions/filter-preferences.actions';
import { ReportType } from '../../../app/shared/constants/reports/common-report';

describe('Filter Preferences Reducer', () => {
    describe('Initial State', () => {
        it('SHOULD return initial state WHEN no action is provided', () => {
            // when
            const result = filterPreferencesReducer(undefined, {} as any);

            // then
            expect(result).toEqual(initialState);
        });
    });

    describe('Load Filter Preferences Actions', () => {
        it('SHOULD set loading to true WHEN loadFilterPreferences action is dispatched', () => {
            // given
            const action = FilterPreferencesActions.loadFilterPreferences({ 
                reportType: ReportType.CONVERSION_REPORT 
            });

            // when
            const result = filterPreferencesReducer(initialState, action);

            // then
            expect(result.isLoading).toBe(true);
            expect(result.error).toBeNull();
        });

        it('SHOULD update state with fieldNames WHEN loadFilterPreferencesSuccess action is dispatched', () => {
            // given
            const fieldNames = ['browser', 'city', 'country'];
            const action = FilterPreferencesActions.loadFilterPreferencesSuccess({ fieldNames });

            // when
            const result = filterPreferencesReducer(initialState, action);

            // then
            expect(result.fieldNames).toEqual(fieldNames);
            expect(result.isLoading).toBe(false);
            expect(result.error).toBeNull();
            expect(result.lastUpdated).toBeDefined();
        });

        it('SHOULD set error and stop loading WHEN loadFilterPreferencesFailure action is dispatched', () => {
            // given
            const error = 'Failed to load filter preferences';
            const action = FilterPreferencesActions.loadFilterPreferencesFailure({ error });

            // when
            const result = filterPreferencesReducer(initialState, action);

            // then
            expect(result.isLoading).toBe(false);
            expect(result.error).toBe(error);
        });
    });

    describe('Update Filter Preferences Actions', () => {
        it('SHOULD set updating to true WHEN updateFilterPreferences action is dispatched', () => {
            // given
            const action = FilterPreferencesActions.updateFilterPreferences({ 
                reportType: ReportType.CONVERSION_REPORT,
                fieldNames: ['browser', 'city']
            });

            // when
            const result = filterPreferencesReducer(initialState, action);

            // then
            expect(result.isUpdating).toBe(true);
            expect(result.error).toBeNull();
        });

        it('SHOULD update state with fieldNames WHEN updateFilterPreferencesSuccess action is dispatched', () => {
            // given
            const fieldNames = ['browser', 'city', 'country'];
            const action = FilterPreferencesActions.updateFilterPreferencesSuccess({ fieldNames });

            // when
            const result = filterPreferencesReducer(initialState, action);

            // then
            expect(result.fieldNames).toEqual(fieldNames);
            expect(result.isUpdating).toBe(false);
            expect(result.error).toBeNull();
            expect(result.lastUpdated).toBeDefined();
        });

        it('SHOULD set error and stop updating WHEN updateFilterPreferencesFailure action is dispatched', () => {
            // given
            const error = 'Failed to update filter preferences';
            const action = FilterPreferencesActions.updateFilterPreferencesFailure({ error });

            // when
            const result = filterPreferencesReducer(initialState, action);

            // then
            expect(result.isUpdating).toBe(false);
            expect(result.error).toBe(error);
        });
    });

    describe('Delete Filter Preferences Actions', () => {
        it('SHOULD set deleting to true WHEN deleteFilterPreferences action is dispatched', () => {
            // given
            const action = FilterPreferencesActions.deleteFilterPreferences({ 
                reportType: ReportType.CONVERSION_REPORT 
            });

            // when
            const result = filterPreferencesReducer(initialState, action);

            // then
            expect(result.isDeleting).toBe(true);
            expect(result.error).toBeNull();
        });

        it('SHOULD clear fieldNames WHEN deleteFilterPreferencesSuccess action is dispatched', () => {
            // given
            const stateWithFields = { ...initialState, fieldNames: ['browser', 'city'] };
            const action = FilterPreferencesActions.deleteFilterPreferencesSuccess();

            // when
            const result = filterPreferencesReducer(stateWithFields, action);

            // then
            expect(result.fieldNames).toEqual([]);
            expect(result.isDeleting).toBe(false);
            expect(result.error).toBeNull();
            expect(result.lastUpdated).toBeDefined();
        });

        it('SHOULD set error and stop deleting WHEN deleteFilterPreferencesFailure action is dispatched', () => {
            // given
            const error = 'Failed to delete filter preferences';
            const action = FilterPreferencesActions.deleteFilterPreferencesFailure({ error });

            // when
            const result = filterPreferencesReducer(initialState, action);

            // then
            expect(result.isDeleting).toBe(false);
            expect(result.error).toBe(error);
        });
    });

    describe('Clear Filter Preferences Actions', () => {
        it('SHOULD set clearing to true WHEN clearFilterPreferences action is dispatched', () => {
            // given
            const action = FilterPreferencesActions.clearFilterPreferences();

            // when
            const result = filterPreferencesReducer(initialState, action);

            // then
            expect(result.isClearing).toBe(true);
            expect(result.error).toBeNull();
        });

        it('SHOULD clear fieldNames WHEN clearFilterPreferencesSuccess action is dispatched', () => {
            // given
            const stateWithFields = { ...initialState, fieldNames: ['browser', 'city'] };
            const action = FilterPreferencesActions.clearFilterPreferencesSuccess();

            // when
            const result = filterPreferencesReducer(stateWithFields, action);

            // then
            expect(result.fieldNames).toEqual([]);
            expect(result.isClearing).toBe(false);
            expect(result.error).toBeNull();
            expect(result.lastUpdated).toBeDefined();
        });

        it('SHOULD set error and stop clearing WHEN clearFilterPreferencesFailure action is dispatched', () => {
            // given
            const error = 'Failed to clear filter preferences';
            const action = FilterPreferencesActions.clearFilterPreferencesFailure({ error });

            // when
            const result = filterPreferencesReducer(initialState, action);

            // then
            expect(result.isClearing).toBe(false);
            expect(result.error).toBe(error);
        });
    });

    describe('Session Storage Actions', () => {
        it('SHOULD update fieldNames WHEN initializeFromSessionStorage action is dispatched', () => {
            // given
            const fieldNames = ['browser', 'city'];
            const action = FilterPreferencesActions.initializeFromSessionStorage({ fieldNames });

            // when
            const result = filterPreferencesReducer(initialState, action);

            // then
            expect(result.fieldNames).toEqual(fieldNames);
            expect(result.lastUpdated).toBeDefined();
        });

        it('SHOULD not change state WHEN updateSessionStorage action is dispatched', () => {
            // given
            const fieldNames = ['browser', 'city'];
            const action = FilterPreferencesActions.updateSessionStorage({ fieldNames });

            // when
            const result = filterPreferencesReducer(initialState, action);

            // then
            expect(result).toEqual(initialState);
        });

        it('SHOULD reset to initial state WHEN clearSessionStorage action is dispatched', () => {
            // given
            const stateWithData = {
                ...initialState,
                fieldNames: ['browser', 'city'],
                isLoading: true,
                error: 'Some error'
            };
            const action = FilterPreferencesActions.clearSessionStorage();

            // when
            const result = filterPreferencesReducer(stateWithData, action);

            // then
            expect(result).toEqual(initialState);
        });
    });

    describe('Save Filter Preferences Actions', () => {
        it('SHOULD set updating to true WHEN saveFilterPreferences action is dispatched', () => {
            // given
            const fieldNames = ['browser', 'city'];
            const action = FilterPreferencesActions.saveFilterPreferences({ fieldNames });

            // when
            const result = filterPreferencesReducer(initialState, action);

            // then
            expect(result.isUpdating).toBe(true);
            expect(result.error).toBeNull();
        });

        it('SHOULD update state with fieldNames WHEN saveFilterPreferencesSuccess action is dispatched', () => {
            // given
            const fieldNames = ['browser', 'city', 'country'];
            const action = FilterPreferencesActions.saveFilterPreferencesSuccess({ fieldNames });

            // when
            const result = filterPreferencesReducer(initialState, action);

            // then
            expect(result.fieldNames).toEqual(fieldNames);
            expect(result.isUpdating).toBe(false);
            expect(result.error).toBeNull();
            expect(result.lastUpdated).toBeDefined();
        });

        it('SHOULD set error and stop updating WHEN saveFilterPreferencesFailure action is dispatched', () => {
            // given
            const error = 'Failed to save filter preferences';
            const action = FilterPreferencesActions.saveFilterPreferencesFailure({ error });

            // when
            const result = filterPreferencesReducer(initialState, action);

            // then
            expect(result.isUpdating).toBe(false);
            expect(result.error).toBe(error);
        });
    });

    describe('UI Actions', () => {
        it('SHOULD not change state WHEN clearFiltersButtonClicked action is dispatched', () => {
            // given
            const action = FilterPreferencesActions.clearFiltersButtonClicked();

            // when
            const result = filterPreferencesReducer(initialState, action);

            // then
            expect(result).toEqual(initialState);
        });

        it('SHOULD update shouldShowSaveFilter WHEN setShouldShowSaveFilter action is dispatched', () => {
            // given
            const shouldShow = true;
            const action = FilterPreferencesActions.setShouldShowSaveFilter({ shouldShow });

            // when
            const result = filterPreferencesReducer(initialState, action);

            // then
            expect(result.shouldShowSaveFilter).toBe(shouldShow);
        });

        it('SHOULD set shouldShowSaveFilter to false WHEN setShouldShowSaveFilter action is dispatched with false', () => {
            // given
            const shouldShow = false;
            const action = FilterPreferencesActions.setShouldShowSaveFilter({ shouldShow });

            // when
            const result = filterPreferencesReducer(initialState, action);

            // then
            expect(result.shouldShowSaveFilter).toBe(false);
        });
    });

    describe('State Immutability', () => {
        it('SHOULD not mutate original state WHEN any action is dispatched', () => {
            // given
            const originalState = { ...initialState };
            const action = FilterPreferencesActions.loadFilterPreferences({ 
                reportType: ReportType.CONVERSION_REPORT 
            });

            // when
            filterPreferencesReducer(originalState, action);

            // then
            expect(originalState).toEqual(initialState);
        });
    });
});
