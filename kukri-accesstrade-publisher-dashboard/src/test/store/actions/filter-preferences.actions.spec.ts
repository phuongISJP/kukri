/**
 * Filter Preferences Actions Tests
 * Tests for all filter preferences actions
 */

import * as FilterPreferencesActions from '../../../app/store/actions/filter-preferences.actions';
import { ReportType } from '../../../app/shared/constants/reports/common-report';

describe('Filter Preferences Actions', () => {
    describe('Load Filter Preferences Actions', () => {
        it('SHOULD create loadFilterPreferences action WHEN called with reportType', () => {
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

        it('SHOULD create loadFilterPreferencesSuccess action WHEN called with fieldNames', () => {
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

        it('SHOULD create loadFilterPreferencesFailure action WHEN called with error', () => {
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
    });

    describe('Update Filter Preferences Actions', () => {
        it('SHOULD create updateFilterPreferences action WHEN called with reportType and fieldNames', () => {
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

        it('SHOULD create updateFilterPreferencesSuccess action WHEN called with fieldNames', () => {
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

        it('SHOULD create updateFilterPreferencesFailure action WHEN called with error', () => {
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
    });

    describe('Delete Filter Preferences Actions', () => {
        it('SHOULD create deleteFilterPreferences action WHEN called with reportType', () => {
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

        it('SHOULD create deleteFilterPreferencesSuccess action WHEN called', () => {
            // when
            const action = FilterPreferencesActions.deleteFilterPreferencesSuccess();

            // then
            expect(action).toEqual({
                type: '[Filter Preferences] Delete Filter Preferences Success'
            });
        });

        it('SHOULD create deleteFilterPreferencesFailure action WHEN called with error', () => {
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
    });

    describe('Clear Filter Preferences Actions', () => {
        it('SHOULD create clearFilterPreferences action WHEN called', () => {
            // when
            const action = FilterPreferencesActions.clearFilterPreferences();

            // then
            expect(action).toEqual({
                type: '[Filter Preferences] Clear Filter Preferences'
            });
        });

        it('SHOULD create clearFilterPreferencesSuccess action WHEN called', () => {
            // when
            const action = FilterPreferencesActions.clearFilterPreferencesSuccess();

            // then
            expect(action).toEqual({
                type: '[Filter Preferences] Clear Filter Preferences Success'
            });
        });

        it('SHOULD create clearFilterPreferencesFailure action WHEN called with error', () => {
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
    });

    describe('Session Storage Actions', () => {
        it('SHOULD create initializeFromSessionStorage action WHEN called with fieldNames', () => {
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

        it('SHOULD create updateSessionStorage action WHEN called with fieldNames', () => {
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

        it('SHOULD create clearSessionStorage action WHEN called', () => {
            // when
            const action = FilterPreferencesActions.clearSessionStorage();

            // then
            expect(action).toEqual({
                type: '[Filter Preferences] Clear Session Storage'
            });
        });
    });

    describe('Save Filter Preferences Actions', () => {
        it('SHOULD create saveFilterPreferences action WHEN called with fieldNames', () => {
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

        it('SHOULD create saveFilterPreferencesSuccess action WHEN called with fieldNames', () => {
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

        it('SHOULD create saveFilterPreferencesFailure action WHEN called with error', () => {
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
    });

    describe('UI Actions', () => {
        it('SHOULD create clearFiltersButtonClicked action WHEN called', () => {
            // when
            const action = FilterPreferencesActions.clearFiltersButtonClicked();

            // then
            expect(action).toEqual({
                type: '[Filter Preferences] Clear Filters Button Clicked'
            });
        });

        it('SHOULD create setShouldShowSaveFilter action WHEN called with shouldShow', () => {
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
});
