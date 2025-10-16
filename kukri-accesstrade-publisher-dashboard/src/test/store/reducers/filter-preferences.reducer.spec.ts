import * as FilterPreferencesActions from '../../../app/store/actions/filter-preferences.actions';
import { ReportType } from '../../../app';
import { initialState } from '../../../app/store/states/filter-preferences.state';
import { FilterPreferencesState } from '../../../app/store/states/filter-preferences.state';
import { filterPreferencesReducer } from '../../../app/store/reducers/filter-preferences.reducer';

describe('FilterPreferencesReducer Test', () => {
    let state: FilterPreferencesState;

    beforeEach(() => {
        state = { ...initialState };
    });

    it('SHOULD return initial state WHEN state is undefined', () => {
        // when
        const result = filterPreferencesReducer(undefined, {} as any);

        // then
        expect(result).toEqual(initialState);
    });

    it('SHOULD return current state WHEN action is unknown', () => {
        // given
        const currentState = { ...state, fieldNames: ['browser', 'city'] };
        const unknownAction = { type: 'UNKNOWN_ACTION' };

        // when
        const result = filterPreferencesReducer(currentState, unknownAction);

        // then
        expect(result).toEqual(currentState);
    });

    describe('Load Filter Preferences', () => {
        it('SHOULD set isLoading to true and clear error WHEN loadFilterPreferences action is dispatched', () => {
            // given
            const action = FilterPreferencesActions.loadFilterPreferences({ reportType: ReportType.CONVERSION_REPORT });
            const currentState = { ...state, error: 'Previous error' };

            // when
            const result = filterPreferencesReducer(currentState, action);

            // then
            expect(result.isLoading).toBe(true);
            expect(result.error).toBeNull();
            expect(result.fieldNames).toEqual(currentState.fieldNames);
            expect(result.isUpdating).toBe(currentState.isUpdating);
            expect(result.isClearing).toBe(currentState.isClearing);
        });

        it('SHOULD set fieldNames, isLoading to false, clear error, and update lastUpdated WHEN loadFilterPreferencesSuccess action is dispatched', () => {
            // given
            const fieldNames = ['browser', 'city', 'country'];
            const action = FilterPreferencesActions.loadFilterPreferencesSuccess({ fieldNames });
            const currentState = { ...state, isLoading: true, error: 'Previous error' };

            // when
            const result = filterPreferencesReducer(currentState, action);

            // then
            expect(result.fieldNames).toEqual(fieldNames);
            expect(result.isLoading).toBe(false);
            expect(result.error).toBeNull();
            expect(result.lastUpdated).toBeDefined();
            expect(new Date(result.lastUpdated).getTime()).toBeLessThanOrEqual(Date.now());
        });

        it('SHOULD set isLoading to false and set error WHEN loadFilterPreferencesFailure action is dispatched', () => {
            // given
            const error = 'Failed to load preferences';
            const action = FilterPreferencesActions.loadFilterPreferencesFailure({ error });
            const currentState = { ...state, isLoading: true };

            // when
            const result = filterPreferencesReducer(currentState, action);

            // then
            expect(result.isLoading).toBe(false);
            expect(result.error).toBe(error);
            expect(result.fieldNames).toEqual(currentState.fieldNames);
        });
    });

    describe('Save Filter Preferences', () => {
        it('SHOULD set isUpdating to true and clear error WHEN saveFilterPreferences action is dispatched', () => {
            // given
            const fieldNames = ['browser', 'city'];
            const action = FilterPreferencesActions.saveFilterPreferences({ fieldNames });
            const currentState = { ...state, error: 'Previous error' };

            // when
            const result = filterPreferencesReducer(currentState, action);

            // then
            expect(result.isUpdating).toBe(true);
            expect(result.error).toBeNull();
            expect(result.fieldNames).toEqual(currentState.fieldNames);
            expect(result.isLoading).toBe(currentState.isLoading);
            expect(result.isClearing).toBe(currentState.isClearing);
        });

        it('SHOULD set fieldNames, isUpdating to false, clear error, and update lastUpdated WHEN saveFilterPreferencesSuccess action is dispatched', () => {
            // given
            const fieldNames = ['browser', 'city', 'country'];
            const action = FilterPreferencesActions.saveFilterPreferencesSuccess({ fieldNames });
            const currentState = { ...state, isUpdating: true, error: 'Previous error' };

            // when
            const result = filterPreferencesReducer(currentState, action);

            // then
            expect(result.fieldNames).toEqual(fieldNames);
            expect(result.isUpdating).toBe(false);
            expect(result.error).toBeNull();
            expect(result.lastUpdated).toBeDefined();
            expect(new Date(result.lastUpdated).getTime()).toBeLessThanOrEqual(Date.now());
        });

        it('SHOULD set isUpdating to false and set error WHEN saveFilterPreferencesFailure action is dispatched', () => {
            // given
            const error = 'Failed to save preferences';
            const action = FilterPreferencesActions.saveFilterPreferencesFailure({ error });
            const currentState = { ...state, isUpdating: true };

            // when
            const result = filterPreferencesReducer(currentState, action);

            // then
            expect(result.isUpdating).toBe(false);
            expect(result.error).toBe(error);
            expect(result.fieldNames).toEqual(currentState.fieldNames);
        });
    });

    describe('Clear Filter Preferences', () => {
        it('SHOULD set isClearing to true and clear error WHEN clearFilterPreferences action is dispatched', () => {
            // given
            const action = FilterPreferencesActions.clearFilterPreferences();
            const currentState = { ...state, error: 'Previous error' };

            // when
            const result = filterPreferencesReducer(currentState, action);

            // then
            expect(result.isClearing).toBe(true);
            expect(result.error).toBeNull();
            expect(result.fieldNames).toEqual(currentState.fieldNames);
            expect(result.isLoading).toBe(currentState.isLoading);
            expect(result.isUpdating).toBe(currentState.isUpdating);
        });

        it('SHOULD set fieldNames to empty array, isClearing to false, clear error, and update lastUpdated WHEN clearFilterPreferencesSuccess action is dispatched', () => {
            // given
            const action = FilterPreferencesActions.clearFilterPreferencesSuccess();
            const currentState = { ...state, isClearing: true, error: 'Previous error', fieldNames: ['browser', 'city'] };

            // when
            const result = filterPreferencesReducer(currentState, action);

            // then
            expect(result.fieldNames).toEqual([]);
            expect(result.isClearing).toBe(false);
            expect(result.error).toBeNull();
            expect(result.lastUpdated).toBeDefined();
            expect(new Date(result.lastUpdated).getTime()).toBeLessThanOrEqual(Date.now());
        });

        it('SHOULD set isClearing to false and set error WHEN clearFilterPreferencesFailure action is dispatched', () => {
            // given
            const error = 'Failed to clear preferences';
            const action = FilterPreferencesActions.clearFilterPreferencesFailure({ error });
            const currentState = { ...state, isClearing: true };

            // when
            const result = filterPreferencesReducer(currentState, action);

            // then
            expect(result.isClearing).toBe(false);
            expect(result.error).toBe(error);
            expect(result.fieldNames).toEqual(currentState.fieldNames);
        });
    });

    describe('Initialize From Session Storage', () => {
        it('SHOULD set fieldNames and update lastUpdated WHEN initializeFromSessionStorage action is dispatched', () => {
            // given
            const fieldNames = ['browser', 'city'];
            const action = FilterPreferencesActions.initializeFromSessionStorage({ fieldNames });
            const currentState = { ...state };

            // when
            const result = filterPreferencesReducer(currentState, action);

            // then
            expect(result.fieldNames).toEqual(fieldNames);
            expect(result.lastUpdated).toBeDefined();
            expect(new Date(result.lastUpdated).getTime()).toBeLessThanOrEqual(Date.now());
            expect(result.isLoading).toBe(currentState.isLoading);
            expect(result.isUpdating).toBe(currentState.isUpdating);
            expect(result.isClearing).toBe(currentState.isClearing);
            expect(result.error).toBe(currentState.error);
        });

        it('SHOULD handle empty fieldNames array WHEN initializeFromSessionStorage action is dispatched with empty array', () => {
            // given
            const fieldNames: string[] = [];
            const action = FilterPreferencesActions.initializeFromSessionStorage({ fieldNames });

            // when
            const result = filterPreferencesReducer(state, action);

            // then
            expect(result.fieldNames).toEqual([]);
            expect(result.lastUpdated).toBeDefined();
        });
    });

    describe('Update Session Storage', () => {
        it('SHOULD return current state unchanged WHEN updateSessionStorage action is dispatched', () => {
            // given
            const fieldNames = ['browser', 'city'];
            const action = FilterPreferencesActions.updateSessionStorage({ fieldNames });
            const currentState = { ...state, fieldNames: ['existing'] };

            // when
            const result = filterPreferencesReducer(currentState, action);

            // then
            expect(result).toEqual(currentState);
        });
    });

    describe('Clear Session Storage', () => {
        it('SHOULD return initial state WHEN clearSessionStorage action is dispatched', () => {
            // given
            const action = FilterPreferencesActions.clearSessionStorage();
            const currentState = { 
                ...state, 
                fieldNames: ['browser', 'city'],
                isLoading: true,
                isUpdating: true,
                isClearing: true,
                error: 'Some error',
                lastUpdated: '2023-01-01T00:00:00Z'
            };

            // when
            const result = filterPreferencesReducer(currentState, action);

            // then
            expect(result).toEqual(initialState);
        });
    });

    describe('Edge Cases', () => {
        it('SHOULD handle null fieldNames WHEN saveFilterPreferencesSuccess action is dispatched with null', () => {
            // given
            const fieldNames = null as any;
            const action = FilterPreferencesActions.saveFilterPreferencesSuccess({ fieldNames });

            // when
            const result = filterPreferencesReducer(state, action);

            // then
            expect(result.fieldNames).toBeNull();
            expect(result.isUpdating).toBe(false);
            expect(result.error).toBeNull();
        });

        it('SHOULD handle undefined fieldNames WHEN saveFilterPreferencesSuccess action is dispatched with undefined', () => {
            // given
            const fieldNames = undefined as any;
            const action = FilterPreferencesActions.saveFilterPreferencesSuccess({ fieldNames });

            // when
            const result = filterPreferencesReducer(state, action);

            // then
            expect(result.fieldNames).toBeUndefined();
            expect(result.isUpdating).toBe(false);
            expect(result.error).toBeNull();
        });

        it('SHOULD handle empty string error WHEN loadFilterPreferencesFailure action is dispatched with empty string', () => {
            // given
            const error = '';
            const action = FilterPreferencesActions.loadFilterPreferencesFailure({ error });

            // when
            const result = filterPreferencesReducer(state, action);

            // then
            expect(result.error).toBe('');
            expect(result.isLoading).toBe(false);
        });

        it('SHOULD handle null error WHEN saveFilterPreferencesFailure action is dispatched with null', () => {
            // given
            const error = null as any;
            const action = FilterPreferencesActions.saveFilterPreferencesFailure({ error });

            // when
            const result = filterPreferencesReducer(state, action);

            // then
            expect(result.error).toBeNull();
            expect(result.isUpdating).toBe(false);
        });

        it('SHOULD handle undefined error WHEN clearFilterPreferencesFailure action is dispatched with undefined', () => {
            // given
            const error = undefined as any;
            const action = FilterPreferencesActions.clearFilterPreferencesFailure({ error });

            // when
            const result = filterPreferencesReducer(state, action);

            // then
            expect(result.error).toBeUndefined();
            expect(result.isClearing).toBe(false);
        });

        it('SHOULD handle large fieldNames array WHEN saveFilterPreferencesSuccess action is dispatched with large array', () => {
            // given
            const fieldNames = Array.from({ length: 100 }, (_, i) => `field_${i}`);
            const action = FilterPreferencesActions.saveFilterPreferencesSuccess({ fieldNames });

            // when
            const result = filterPreferencesReducer(state, action);

            // then
            expect(result.fieldNames).toEqual(fieldNames);
            expect(result.fieldNames.length).toBe(100);
            expect(result.isUpdating).toBe(false);
            expect(result.error).toBeNull();
        });

        it('SHOULD preserve other state properties WHEN loadFilterPreferences action is dispatched', () => {
            // given
            const action = FilterPreferencesActions.loadFilterPreferences({ reportType: ReportType.CONVERSION_REPORT });
            const currentState = { 
                ...state, 
                fieldNames: ['existing'],
                isUpdating: true,
                isClearing: true,
                lastUpdated: '2023-01-01T00:00:00Z'
            };

            // when
            const result = filterPreferencesReducer(currentState, action);

            // then
            expect(result.fieldNames).toEqual(['existing']);
            expect(result.isUpdating).toBe(true);
            expect(result.isClearing).toBe(true);
            expect(result.lastUpdated).toBe('2023-01-01T00:00:00Z');
            expect(result.isLoading).toBe(true);
            expect(result.error).toBeNull();
        });

        it('SHOULD preserve other state properties WHEN saveFilterPreferences action is dispatched', () => {
            // given
            const fieldNames = ['browser', 'city'];
            const action = FilterPreferencesActions.saveFilterPreferences({ fieldNames });
            const currentState = { 
                ...state, 
                fieldNames: ['existing'],
                isLoading: true,
                isClearing: true,
                lastUpdated: '2023-01-01T00:00:00Z'
            };

            // when
            const result = filterPreferencesReducer(currentState, action);

            // then
            expect(result.fieldNames).toEqual(['existing']);
            expect(result.isLoading).toBe(true);
            expect(result.isClearing).toBe(true);
            expect(result.lastUpdated).toBe('2023-01-01T00:00:00Z');
            expect(result.isUpdating).toBe(true);
            expect(result.error).toBeNull();
        });

        it('SHOULD preserve other state properties WHEN clearFilterPreferences action is dispatched', () => {
            // given
            const action = FilterPreferencesActions.clearFilterPreferences();
            const currentState = { 
                ...state, 
                fieldNames: ['existing'],
                isLoading: true,
                isUpdating: true,
                lastUpdated: '2023-01-01T00:00:00Z'
            };

            // when
            const result = filterPreferencesReducer(currentState, action);

            // then
            expect(result.fieldNames).toEqual(['existing']);
            expect(result.isLoading).toBe(true);
            expect(result.isUpdating).toBe(true);
            expect(result.lastUpdated).toBe('2023-01-01T00:00:00Z');
            expect(result.isClearing).toBe(true);
            expect(result.error).toBeNull();
        });
    });
});