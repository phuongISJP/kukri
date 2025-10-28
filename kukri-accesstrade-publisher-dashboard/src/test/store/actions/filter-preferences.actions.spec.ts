/**
 * Filter Preferences Actions Tests
 * Tests for all filter preferences actions
 */

import * as FilterPreferencesActions from '../../../app/store/actions/filter-preferences.actions';
import { ReportType } from '../../../app/shared/constants/reports/common-report';

describe('Filter Preferences Actions Test', () => {
    it('Method loadFilterPreferences SHOULD create loadFilterPreferences action WHEN called with reportType', () => {
        // given
        const reportType = ReportType.CONVERSION_REPORT;

        // when
        const action = FilterPreferencesActions.loadFilterPreferences({ reportType });

        // then
        expect(action).toEqual({
            type: '[Filter Preferences] Load Filter Preferences',
            reportType
        });
    });

    it('Method loadFilterPreferencesSuccess SHOULD create loadFilterPreferencesSuccess action WHEN called with fieldNames', () => {
        // given
        const fieldNames = ['browser', 'city', 'country'];

        // when
        const action = FilterPreferencesActions.loadFilterPreferencesSuccess({ fieldNames });

        // then
        expect(action).toEqual({
            type: '[Filter Preferences] Load Filter Preferences Success',
            fieldNames
        });
    });

    it('Method loadFilterPreferencesFailure SHOULD create loadFilterPreferencesFailure action WHEN called with error', () => {
        // given
        const error = 'Failed to load filter preferences';

        // when
        const action = FilterPreferencesActions.loadFilterPreferencesFailure({ error });

        // then
        expect(action).toEqual({
            type: '[Filter Preferences] Load Filter Preferences Failure',
            error
        });
    });

    it('Method updateFilterPreferences SHOULD create updateFilterPreferences action WHEN called with reportType and fieldNames', () => {
        // given
        const reportType = ReportType.CONVERSION_REPORT;
        const fieldNames = ['browser', 'city'];

        // when
        const action = FilterPreferencesActions.updateFilterPreferences({ reportType, fieldNames });

        // then
        expect(action).toEqual({
            type: '[Filter Preferences] Update Filter Preferences',
            reportType,
            fieldNames
        });
    });

    it('Method updateFilterPreferencesSuccess SHOULD create updateFilterPreferencesSuccess action WHEN called with fieldNames', () => {
        // given
        const fieldNames = ['browser', 'city', 'country'];

        // when
        const action = FilterPreferencesActions.updateFilterPreferencesSuccess({ fieldNames });

        // then
        expect(action).toEqual({
            type: '[Filter Preferences] Update Filter Preferences Success',
            fieldNames
        });
    });

    it('Method updateFilterPreferencesFailure SHOULD create updateFilterPreferencesFailure action WHEN called with error', () => {
        // given
        const error = 'Failed to update filter preferences';

        // when
        const action = FilterPreferencesActions.updateFilterPreferencesFailure({ error });

        // then
        expect(action).toEqual({
            type: '[Filter Preferences] Update Filter Preferences Failure',
            error
        });
    });

    it('Method deleteFilterPreferences SHOULD create deleteFilterPreferences action WHEN called with reportType', () => {
        // given
        const reportType = ReportType.CONVERSION_REPORT;

        // when
        const action = FilterPreferencesActions.deleteFilterPreferences({ reportType });

        // then
        expect(action).toEqual({
            type: '[Filter Preferences] Delete Filter Preferences',
            reportType
        });
    });

    it('Method deleteFilterPreferencesSuccess SHOULD create deleteFilterPreferencesSuccess action WHEN called', () => {
        // when
        const action = FilterPreferencesActions.deleteFilterPreferencesSuccess();

        // then
        expect(action).toEqual({
            type: '[Filter Preferences] Delete Filter Preferences Success'
        });
    });

    it('Method deleteFilterPreferencesFailure SHOULD create deleteFilterPreferencesFailure action WHEN called with error', () => {
        // given
        const error = 'Failed to delete filter preferences';

        // when
        const action = FilterPreferencesActions.deleteFilterPreferencesFailure({ error });

        // then
        expect(action).toEqual({
            type: '[Filter Preferences] Delete Filter Preferences Failure',
            error
        });
    });

    it('Method clearFilterPreferences SHOULD create clearFilterPreferences action WHEN called', () => {
        // when
        const action = FilterPreferencesActions.clearFilterPreferences();

        // then
        expect(action).toEqual({
            type: '[Filter Preferences] Clear Filter Preferences'
        });
    });

    it('Method clearFilterPreferencesSuccess SHOULD create clearFilterPreferencesSuccess action WHEN called', () => {
        // when
        const action = FilterPreferencesActions.clearFilterPreferencesSuccess();

        // then
        expect(action).toEqual({
            type: '[Filter Preferences] Clear Filter Preferences Success'
        });
    });

    it('Method clearFilterPreferencesFailure SHOULD create clearFilterPreferencesFailure action WHEN called with error', () => {
        // given
        const error = 'Failed to clear filter preferences';

        // when
        const action = FilterPreferencesActions.clearFilterPreferencesFailure({ error });

        // then
        expect(action).toEqual({
            type: '[Filter Preferences] Clear Filter Preferences Failure',
            error
        });
    });

    it('Method initializeFromSessionStorage SHOULD create initializeFromSessionStorage action WHEN called with fieldNames', () => {
        // given
        const fieldNames = ['browser', 'city'];

        // when
        const action = FilterPreferencesActions.initializeFromSessionStorage({ fieldNames });

        // then
        expect(action).toEqual({
            type: '[Filter Preferences] Initialize From Session Storage',
            fieldNames
        });
    });

    it('Method updateSessionStorage SHOULD create updateSessionStorage action WHEN called with fieldNames', () => {
        // given
        const fieldNames = ['browser', 'city', 'country'];

        // when
        const action = FilterPreferencesActions.updateSessionStorage({ fieldNames });

        // then
        expect(action).toEqual({
            type: '[Filter Preferences] Update Session Storage',
            fieldNames
        });
    });

    it('Method clearSessionStorage SHOULD create clearSessionStorage action WHEN called', () => {
        // when
        const action = FilterPreferencesActions.clearSessionStorage();

        // then
        expect(action).toEqual({
            type: '[Filter Preferences] Clear Session Storage'
        });
    });

    it('Method saveFilterPreferences SHOULD create saveFilterPreferences action WHEN called with fieldNames', () => {
        // given
        const fieldNames = ['browser', 'city'];

        // when
        const action = FilterPreferencesActions.saveFilterPreferences({ fieldNames });

        // then
        expect(action).toEqual({
            type: '[Filter Preferences] Save Filter Preferences',
            fieldNames
        });
    });

    it('Method saveFilterPreferencesSuccess SHOULD create saveFilterPreferencesSuccess action WHEN called with fieldNames', () => {
        // given
        const fieldNames = ['browser', 'city', 'country'];

        // when
        const action = FilterPreferencesActions.saveFilterPreferencesSuccess({ fieldNames });

        // then
        expect(action).toEqual({
            type: '[Filter Preferences] Save Filter Preferences Success',
            fieldNames
        });
    });

    it('Method saveFilterPreferencesFailure SHOULD create saveFilterPreferencesFailure action WHEN called with error', () => {
        // given
        const error = 'Failed to save filter preferences';

        // when
        const action = FilterPreferencesActions.saveFilterPreferencesFailure({ error });

        // then
        expect(action).toEqual({
            type: '[Filter Preferences] Save Filter Preferences Failure',
            error
        });
    });

    it('Method clearFiltersButtonClicked SHOULD create clearFiltersButtonClicked action WHEN called', () => {
        // when
        const action = FilterPreferencesActions.clearFiltersButtonClicked();

        // then
        expect(action).toEqual({
            type: '[Filter Preferences] Clear Filters Button Clicked'
        });
    });

    it('Method setShouldShowSaveFilter SHOULD create setShouldShowSaveFilter action WHEN called with shouldShow', () => {
        // given
        const shouldShow = true;

        // when
        const action = FilterPreferencesActions.setShouldShowSaveFilter({ shouldShow });

        // then
        expect(action).toEqual({
            type: '[Filter Preferences] Set Should Show Save Filter',
            shouldShow
        });
    });
});
