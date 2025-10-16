import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable, of, throwError } from 'rxjs';
import { FilterPreferencesEffects } from '../../../app/store/effects/filter-preferences.effects';
import { ApiService } from '../../../app/shared/services/common/api.service';
import { sessionStorageName } from '../../../app/shared/constants/local-storage';
import { ReportType } from '../../../app/shared/constants/reports/common-report';
import { FilterPreferencesResponse, SessionFilterPreferences } from '../../../app/shared/models/reports/conversion-report/filter-preferences.model';
import * as FilterPreferencesActions from '../../../app/store/actions/filter-preferences.actions';

class MockApiService {
    getData = jasmine.createSpy('getData');
    postDataAndExtractResult = jasmine.createSpy('postDataAndExtractResult');
}

describe('FilterPreferencesEffects Test', () => {
    let actions$: Observable<any>;
    let effects: FilterPreferencesEffects;
    let mockApiService: MockApiService;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                FilterPreferencesEffects,
                provideMockActions(() => actions$),
                { provide: ApiService, useClass: MockApiService }
            ]
        });

        effects = TestBed.inject(FilterPreferencesEffects);
        mockApiService = TestBed.inject(ApiService) as any;
    });

    afterEach(() => {
        sessionStorage.clear();
    });

    it('Effect loadFilterPreferences$ SHOULD return loadFilterPreferencesSuccess action WHEN API call succeeds', (done) => {
        // given
        const fieldNames = ['browser', 'city'];
        const response = { selectedFields: fieldNames };
        mockApiService.getData.and.returnValue(of(response));
        actions$ = of(FilterPreferencesActions.loadFilterPreferences({ reportType: ReportType.CONVERSION_REPORT }));

        // when
        effects.loadFilterPreferences$.subscribe(action => {
            // then
            expect(action).toEqual(FilterPreferencesActions.loadFilterPreferencesSuccess({ fieldNames }));
            expect(mockApiService.getData).toHaveBeenCalledWith('/v1/publishers/me/field-preferences?reportType=CONVERSION_REPORT');
            done();
        });
    });

    it('Effect loadFilterPreferences$ SHOULD return loadFilterPreferencesSuccess with empty array WHEN API returns null selectedFields', (done) => {
        // given
        const response = { selectedFields: null };
        mockApiService.getData.and.returnValue(of(response));
        actions$ = of(FilterPreferencesActions.loadFilterPreferences({ reportType: ReportType.CONVERSION_REPORT }));

        // when
        effects.loadFilterPreferences$.subscribe(action => {
            // then
            expect(action).toEqual(FilterPreferencesActions.loadFilterPreferencesSuccess({ fieldNames: [] }));
            done();
        });
    });

    it('Effect loadFilterPreferences$ SHOULD return loadFilterPreferencesSuccess with empty array WHEN API returns empty response', (done) => {
        // given
        mockApiService.getData.and.returnValue(of({}));
        actions$ = of(FilterPreferencesActions.loadFilterPreferences({ reportType: ReportType.CONVERSION_REPORT }));

        // when
        effects.loadFilterPreferences$.subscribe(action => {
            // then
            expect(action).toEqual(FilterPreferencesActions.loadFilterPreferencesSuccess({ fieldNames: [] }));
            done();
        });
    });

    it('Effect loadFilterPreferences$ SHOULD return loadFilterPreferencesFailure action WHEN API call fails', (done) => {
        // given
        const error = new Error('API Error');
        mockApiService.getData.and.returnValue(throwError(error));
        actions$ = of(FilterPreferencesActions.loadFilterPreferences({ reportType: ReportType.CONVERSION_REPORT }));
        spyOn(console, 'error');

        // when
        effects.loadFilterPreferences$.subscribe(action => {
            // then
            expect(action).toEqual(FilterPreferencesActions.loadFilterPreferencesFailure({ error: 'API Error' }));
            expect(console.error).toHaveBeenCalledWith('Failed to load filter preferences:', error);
            done();
        });
    });

    it('Effect loadFilterPreferences$ SHOULD return loadFilterPreferencesFailure with default message WHEN API call fails without message', (done) => {
        // given
        mockApiService.getData.and.returnValue(throwError({}));
        actions$ = of(FilterPreferencesActions.loadFilterPreferences({ reportType: ReportType.CONVERSION_REPORT }));
        spyOn(console, 'error');

        // when
        effects.loadFilterPreferences$.subscribe(action => {
            // then
            expect(action).toEqual(FilterPreferencesActions.loadFilterPreferencesFailure({ 
                error: 'Failed to load filter preferences' 
            }));
            done();
        });
    });


    it('Effect clearFilterPreferences$ SHOULD return clearFilterPreferencesSuccess action WHEN clearFilterPreferences is dispatched', (done) => {
        // given
        actions$ = of(FilterPreferencesActions.clearFilterPreferences());

        // when
        effects.clearFilterPreferences$.subscribe(action => {
            // then
            expect(action).toEqual(FilterPreferencesActions.clearFilterPreferencesSuccess());
            done();
        });
    });


    it('Effect updateSessionStorage$ SHOULD update session storage WHEN loadFilterPreferencesSuccess action is dispatched', (done) => {
        // given
        const fieldNames = ['country', 'device'];
        actions$ = of(FilterPreferencesActions.loadFilterPreferencesSuccess({ fieldNames }));

        // when
        effects.updateSessionStorage$.subscribe(() => {
            // then
            const stored = sessionStorage.getItem(sessionStorageName.campaignConversionFilterTabsKey);
            const parsed: SessionFilterPreferences = JSON.parse(stored!);
            expect(parsed.fieldNames).toEqual(fieldNames);
            done();
        });
    });

    it('Effect updateSessionStorage$ SHOULD update session storage WHEN updateSessionStorage action is dispatched', (done) => {
        // given
        const fieldNames = ['browser'];
        actions$ = of(FilterPreferencesActions.updateSessionStorage({ fieldNames }));

        // when
        effects.updateSessionStorage$.subscribe(() => {
            // then
            const stored = sessionStorage.getItem(sessionStorageName.campaignConversionFilterTabsKey);
            const parsed: SessionFilterPreferences = JSON.parse(stored!);
            expect(parsed.fieldNames).toEqual(fieldNames);
            done();
        });
    });

    it('Effect updateSessionStorage$ SHOULD handle session storage errors gracefully WHEN storage fails', (done) => {
        // given
        const fieldNames = ['browser'];
        actions$ = of(FilterPreferencesActions.updateSessionStorage({ fieldNames }));
        spyOn(sessionStorage, 'setItem').and.throwError('Storage full');
        spyOn(console, 'error');

        // when
        effects.updateSessionStorage$.subscribe(() => {
            // then
            expect(console.error).toHaveBeenCalledWith('Failed to update session storage:', jasmine.any(Error));
            done();
        });
    });

    it('Effect clearSessionStorage$ SHOULD clear session storage WHEN clearFilterPreferencesSuccess action is dispatched', (done) => {
        // given
        sessionStorage.setItem(sessionStorageName.campaignConversionFilterTabsKey, 'test-data');
        actions$ = of(FilterPreferencesActions.clearFilterPreferencesSuccess());

        // when
        effects.clearSessionStorage$.subscribe(() => {
            // then
            expect(sessionStorage.getItem(sessionStorageName.campaignConversionFilterTabsKey)).toBeNull();
            done();
        });
    });

    it('Effect clearSessionStorage$ SHOULD clear session storage WHEN clearSessionStorage action is dispatched', (done) => {
        // given
        sessionStorage.setItem(sessionStorageName.campaignConversionFilterTabsKey, 'test-data');
        actions$ = of(FilterPreferencesActions.clearSessionStorage());

        // when
        effects.clearSessionStorage$.subscribe(() => {
            // then
            expect(sessionStorage.getItem(sessionStorageName.campaignConversionFilterTabsKey)).toBeNull();
            done();
        });
    });

    it('Effect clearSessionStorage$ SHOULD handle session storage errors gracefully WHEN storage fails', (done) => {
        // given
        actions$ = of(FilterPreferencesActions.clearSessionStorage());
        spyOn(sessionStorage, 'removeItem').and.throwError('Storage error');
        spyOn(console, 'error');

        // when
        effects.clearSessionStorage$.subscribe(() => {
            // then
            expect(console.error).toHaveBeenCalledWith('Failed to clear session storage:', jasmine.any(Error));
            done();
        });
    });
});
