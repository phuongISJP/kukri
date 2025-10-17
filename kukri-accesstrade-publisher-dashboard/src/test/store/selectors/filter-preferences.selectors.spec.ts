/**
 * Filter Preferences Selectors Tests
 * Tests for all filter preferences selectors
 */

import { FilterPreferencesState } from '../../../app/store/states/filter-preferences.state';
import * as FilterPreferencesSelectors from '../../../app/store/selectors/filter-preferences.selectors';

describe('FilterPreferences Selectors Test', () => {
    const initialState: FilterPreferencesState = {
        fieldNames: [],
        isLoading: false,
        isUpdating: false,
        isDeleting: false,
        isClearing: false,
        error: null,
        lastUpdated: null,
        shouldShowSaveFilter: false
    };

    const mockState = {
        filterPreferences: {
            fieldNames: ['browser', 'city', 'country'],
            isLoading: true,
            isUpdating: false,
            isDeleting: false,
            isClearing: true,
            error: 'Test error',
            lastUpdated: '2023-12-01T10:00:00.000Z',
            shouldShowSaveFilter: true
        }
    };

    it('Selector selectFieldNames SHOULD return fieldNames from state WHEN state has fieldNames', () => {
        // when
        const result = FilterPreferencesSelectors.selectFieldNames.projector(mockState.filterPreferences);

        // then
        expect(result).toEqual(['browser', 'city', 'country']);
    });

    it('Selector selectFieldNames SHOULD return empty array WHEN fieldNames is empty', () => {
        // when
        const result = FilterPreferencesSelectors.selectFieldNames.projector(initialState);

        // then
        expect(result).toEqual([]);
    });

    it('Selector selectIsLoading SHOULD return isLoading from state WHEN state has isLoading true', () => {
        // when
        const result = FilterPreferencesSelectors.selectIsLoading.projector(mockState.filterPreferences);

        // then
        expect(result).toBe(true);
    });

    it('Selector selectIsLoading SHOULD return false WHEN not loading', () => {
        // when
        const result = FilterPreferencesSelectors.selectIsLoading.projector(initialState);

        // then
        expect(result).toBe(false);
    });


    it('Selector selectIsClearing SHOULD return isClearing from state WHEN state has isClearing true', () => {
        // when
        const result = FilterPreferencesSelectors.selectIsClearing.projector(mockState.filterPreferences);

        // then
        expect(result).toBe(true);
    });

    it('Selector selectIsClearing SHOULD return false WHEN not clearing', () => {
        // when
        const result = FilterPreferencesSelectors.selectIsClearing.projector(initialState);

        // then
        expect(result).toBe(false);
    });

    it('Selector selectError SHOULD return error from state WHEN state has error', () => {
        // when
        const result = FilterPreferencesSelectors.selectError.projector(mockState.filterPreferences);

        // then
        expect(result).toBe('Test error');
    });

    it('Selector selectError SHOULD return null WHEN no error', () => {
        // when
        const result = FilterPreferencesSelectors.selectError.projector(initialState);

        // then
        expect(result).toBeNull();
    });

    it('Selector selectLastUpdated SHOULD return lastUpdated from state WHEN state has lastUpdated', () => {
        // when
        const result = FilterPreferencesSelectors.selectLastUpdated.projector(mockState.filterPreferences);

        // then
        expect(result).toBe('2023-12-01T10:00:00.000Z');
    });

    it('Selector selectLastUpdated SHOULD return null WHEN no lastUpdated', () => {
        // when
        const result = FilterPreferencesSelectors.selectLastUpdated.projector(initialState);

        // then
        expect(result).toBeNull();
    });

    it('Selector selectIsAnyOperationInProgress SHOULD return true WHEN loading', () => {
        // given
        const loadingState = { ...initialState, isLoading: true };

        // when
        const result = FilterPreferencesSelectors.selectIsAnyOperationInProgress.projector(loadingState);

        // then
        expect(result).toBe(true);
    });

    it('Selector selectIsAnyOperationInProgress SHOULD return true WHEN updating', () => {
        // given
        const updatingState = { ...initialState, isUpdating: true };

        // when
        const result = FilterPreferencesSelectors.selectIsAnyOperationInProgress.projector(updatingState);

        // then
        expect(result).toBe(true);
    });

    it('Selector selectIsAnyOperationInProgress SHOULD return true WHEN clearing', () => {
        // given
        const clearingState = { ...initialState, isClearing: true };

        // when
        const result = FilterPreferencesSelectors.selectIsAnyOperationInProgress.projector(clearingState);

        // then
        expect(result).toBe(true);
    });

    it('Selector selectIsAnyOperationInProgress SHOULD return true WHEN multiple operations in progress', () => {
        // given
        const multipleOperationsState = {
            ...initialState,
            isLoading: true,
            isUpdating: true,
            isClearing: true
        };

        // when
        const result = FilterPreferencesSelectors.selectIsAnyOperationInProgress.projector(multipleOperationsState);

        // then
        expect(result).toBe(true);
    });

    it('Selector selectIsAnyOperationInProgress SHOULD return false WHEN no operations in progress', () => {
        // when
        const result = FilterPreferencesSelectors.selectIsAnyOperationInProgress.projector(initialState);

        // then
        expect(result).toBe(false);
    });

    it('Selector selectIsUpdating SHOULD return isUpdating from state WHEN state has isUpdating true', () => {
        // given
        const updatingState = { ...initialState, isUpdating: true };

        // when
        const result = FilterPreferencesSelectors.selectIsUpdating.projector(updatingState);

        // then
        expect(result).toBe(true);
    });

    it('Selector selectIsUpdating SHOULD return false WHEN not updating', () => {
        // when
        const result = FilterPreferencesSelectors.selectIsUpdating.projector(initialState);

        // then
        expect(result).toBe(false);
    });

    it('Selector selectIsDeleting SHOULD return isDeleting from state WHEN state has isDeleting true', () => {
        // given
        const deletingState = { ...initialState, isDeleting: true };

        // when
        const result = FilterPreferencesSelectors.selectIsDeleting.projector(deletingState);

        // then
        expect(result).toBe(true);
    });

    it('Selector selectIsDeleting SHOULD return false WHEN not deleting', () => {
        // when
        const result = FilterPreferencesSelectors.selectIsDeleting.projector(initialState);

        // then
        expect(result).toBe(false);
    });

    it('Selector selectShouldShowSaveFilter SHOULD return shouldShowSaveFilter from state WHEN state has shouldShowSaveFilter true', () => {
        // when
        const result = FilterPreferencesSelectors.selectShouldShowSaveFilter.projector(mockState.filterPreferences);

        // then
        expect(result).toBe(true);
    });

    it('Selector selectShouldShowSaveFilter SHOULD return false WHEN shouldShowSaveFilter is false', () => {
        // when
        const result = FilterPreferencesSelectors.selectShouldShowSaveFilter.projector(initialState);

        // then
        expect(result).toBe(false);
    });
});
