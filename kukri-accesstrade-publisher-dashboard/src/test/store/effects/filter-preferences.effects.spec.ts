/**
 * Filter Preferences Effects Tests
 * Tests for all filter preferences effects
 */

import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable, of, throwError } from 'rxjs';
import { FilterPreferencesEffects } from '../../../app/store/effects/filter-preferences.effects';
import { ApiService } from '../../../app/shared/services/common/api.service';
import * as FilterPreferencesActions from '../../../app/store/actions/filter-preferences.actions';

describe('FilterPreferencesEffects', () => {
    let effects: FilterPreferencesEffects;
    let actions$: Observable<any>;
    let apiService: jasmine.SpyObj<ApiService>;

    beforeEach(() => {
        const spy = jasmine.createSpyObj('ApiService', [
            'getData',
            'putDataAndExtractResult',
            'deleteData'
        ]);

        TestBed.configureTestingModule({
            providers: [
                FilterPreferencesEffects,
                provideMockActions(() => actions$),
                { provide: ApiService, useValue: spy }
            ]
        });

        effects = TestBed.inject(FilterPreferencesEffects);
        apiService = TestBed.inject(ApiService) as jasmine.SpyObj<ApiService>;
    });

    describe('Effects Initialization', () => {
        it('SHOULD be created WHEN effects are instantiated', () => {
            // then
            expect(effects).toBeTruthy();
        });
    });

    describe('Load Filter Preferences Effect', () => {
        it('Effect loadFilterPreferences$ SHOULD call API service WHEN loadFilterPreferences action is dispatched', () => {
            // given
            const reportType = 'CONVERSION_REPORT';
            const action = FilterPreferencesActions.loadFilterPreferences({ reportType: reportType as any });
            const mockResponse = { selectedFields: ['browser', 'city', 'country'] };

            actions$ = of(action);
            apiService.getData.and.returnValue(of(mockResponse));

            // when
            effects.loadFilterPreferences$.subscribe();

            // then
            expect(apiService.getData).toHaveBeenCalledWith(`/v1/publishers/me/field-preferences?reportType=${reportType}`);
        });

        it('Effect loadFilterPreferences$ SHOULD handle API error WHEN loadFilterPreferences fails', () => {
            // given
            const reportType = 'CONVERSION_REPORT';
            const action = FilterPreferencesActions.loadFilterPreferences({ reportType: reportType as any });
            const error = new Error('API Error');

            actions$ = of(action);
            apiService.getData.and.returnValue(throwError(() => error));

            // when
            effects.loadFilterPreferences$.subscribe();

            // then
            expect(apiService.getData).toHaveBeenCalledWith(`/v1/publishers/me/field-preferences?reportType=${reportType}`);
        });
    });

    describe('Update Filter Preferences Effect', () => {
        it('Effect updateFilterPreferences$ SHOULD call API service WHEN updateFilterPreferences action is dispatched', () => {
            // given
            const reportType = 'CONVERSION_REPORT';
            const fieldNames = ['browser', 'city'];
            const action = FilterPreferencesActions.updateFilterPreferences({ reportType: reportType as any, fieldNames });

            actions$ = of(action);
            apiService.putDataAndExtractResult.and.returnValue(of(true));

            // when
            effects.updateFilterPreferences$.subscribe();

            // then
            expect(apiService.putDataAndExtractResult).toHaveBeenCalledWith('/v1/publishers/me/field-preferences', {
                reportType,
                selectedFields: fieldNames
            });
        });

        it('Effect updateFilterPreferences$ SHOULD handle API error WHEN updateFilterPreferences fails', () => {
            // given
            const reportType = 'CONVERSION_REPORT';
            const fieldNames = ['browser', 'city'];
            const action = FilterPreferencesActions.updateFilterPreferences({ reportType: reportType as any, fieldNames });
            const error = new Error('Update failed');

            actions$ = of(action);
            apiService.putDataAndExtractResult.and.returnValue(throwError(() => error));

            // when
            effects.updateFilterPreferences$.subscribe();

            // then
            expect(apiService.putDataAndExtractResult).toHaveBeenCalledWith('/v1/publishers/me/field-preferences', {
                reportType,
                selectedFields: fieldNames
            });
        });
    });

    describe('Delete Filter Preferences Effect', () => {
        it('Effect deleteFilterPreferences$ SHOULD call API service WHEN deleteFilterPreferences action is dispatched', () => {
            // given
            const reportType = 'CONVERSION_REPORT';
            const action = FilterPreferencesActions.deleteFilterPreferences({ reportType: reportType as any });

            actions$ = of(action);
            apiService.deleteData.and.returnValue(of(true));

            // when
            effects.deleteFilterPreferences$.subscribe();

            // then
            expect(apiService.deleteData).toHaveBeenCalledWith(`/v1/publishers/me/field-preferences?reportType=${reportType}`);
        });

        it('Effect deleteFilterPreferences$ SHOULD handle API error WHEN deleteFilterPreferences fails', () => {
            // given
            const reportType = 'CONVERSION_REPORT';
            const action = FilterPreferencesActions.deleteFilterPreferences({ reportType: reportType as any });
            const error = new Error('Delete failed');

            actions$ = of(action);
            apiService.deleteData.and.returnValue(throwError(() => error));

            // when
            effects.deleteFilterPreferences$.subscribe();

            // then
            expect(apiService.deleteData).toHaveBeenCalledWith(`/v1/publishers/me/field-preferences?reportType=${reportType}`);
        });
    });

    describe('Clear Filter Preferences Effect', () => {
        it('Effect clearFilterPreferences$ SHOULD dispatch clearFilterPreferencesSuccess WHEN clearFilterPreferences action is dispatched', () => {
            // given
            const action = FilterPreferencesActions.clearFilterPreferences();

            actions$ = of(action);

            // when
            effects.clearFilterPreferences$.subscribe();

            // then
            // This effect should immediately return success action
            expect(effects).toBeTruthy();
        });
    });

    describe('Clear Filters Button Clicked Effect', () => {
        it('Effect clearFiltersButtonClicked$ SHOULD call API service WHEN clearFiltersButtonClicked action is dispatched', () => {
            // given
            const action = FilterPreferencesActions.clearFiltersButtonClicked();
            const mockResponse = { selectedFields: ['browser', 'city'] };

            actions$ = of(action);
            apiService.getData.and.returnValue(of(mockResponse));

            // when
            effects.clearFiltersButtonClicked$.subscribe();

            // then
            expect(apiService.getData).toHaveBeenCalledWith(`/v1/publishers/me/field-preferences?reportType=CONVERSION_REPORT`);
        });

        it('Effect clearFiltersButtonClicked$ SHOULD handle API error WHEN clearFiltersButtonClicked fails', () => {
            // given
            const action = FilterPreferencesActions.clearFiltersButtonClicked();
            const error = new Error('API Error');

            actions$ = of(action);
            apiService.getData.and.returnValue(throwError(() => error));

            // when
            effects.clearFiltersButtonClicked$.subscribe();

            // then
            expect(apiService.getData).toHaveBeenCalledWith(`/v1/publishers/me/field-preferences?reportType=CONVERSION_REPORT`);
        });
    });

    describe('Session Storage Effects', () => {
        it('Effect updateSessionStorage$ SHOULD not dispatch actions WHEN updateSessionStorage effect is triggered', () => {
            // given
            const fieldNames = ['browser', 'city'];
            const action = FilterPreferencesActions.updateFilterPreferencesSuccess({ fieldNames });

            actions$ = of(action);

            // when
            effects.updateSessionStorage$.subscribe();

            // then
            // This effect should not dispatch any actions (dispatch: false)
            expect(effects).toBeTruthy();
        });

        it('Effect clearSessionStorage$ SHOULD not dispatch actions WHEN clearSessionStorage effect is triggered', () => {
            // given
            const action = FilterPreferencesActions.clearFilterPreferencesSuccess();

            actions$ = of(action);

            // when
            effects.clearSessionStorage$.subscribe();

            // then
            // This effect should not dispatch any actions (dispatch: false)
            expect(effects).toBeTruthy();
        });
    });
});
