import { inject, TestBed } from '@angular/core/testing';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';
import { FilterPreferencesService } from '../../../../app/shared/services/reports/filter-preferences.service';
import { sessionStorageName } from '../../../../app/shared/constants/local-storage';
import { SessionFilterPreferences } from '../../../../app/shared/models/reports/conversion-report/filter-preferences.model';
import { ReportType } from '../../../../app/shared/constants/reports/common-report';
import { AppState } from '../../../../app/store/app.state';
import * as FilterPreferencesActions from '../../../../app/store/actions/filter-preferences.actions';

class MockStore {
    dispatch = jasmine.createSpy('dispatch');
    select = jasmine.createSpy('select');
}

describe('FilterPreferencesService Test', () => {
    let underTest: FilterPreferencesService;
    const mockStore: MockStore = new MockStore();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: Store, useValue: mockStore }
            ]
        });
    });

    beforeEach(inject([Store], (store: Store<AppState>) => {
        mockStore.select.and.callFake((selector: any) => {
            if (selector.toString().includes('selectFieldNames')) {
                return of(['browser', 'city']);
            }
            if (selector.toString().includes('selectIsLoading')) {
                return of(false);
            }
            if (selector.toString().includes('selectIsSaving')) {
                return of(false);
            }
            if (selector.toString().includes('selectIsClearing')) {
                return of(false);
            }
            if (selector.toString().includes('selectError')) {
                return of(null);
            }
            if (selector.toString().includes('selectLastUpdated')) {
                return of(null);
            }
            if (selector.toString().includes('selectIsAnyOperationInProgress')) {
                return of(false);
            }
            return of(null);
        });
        
        underTest = new FilterPreferencesService(store);
    }));

    it('SHOULD create service WHEN instantiated', () => {
        // then
        expect(underTest).toBeTruthy();
    });

    it('SHOULD initialize observables WHEN service is created', () => {
        // when & then
        expect(underTest.filterPreferences$).toBeDefined();
        expect(underTest.isLoading$).toBeDefined();
        expect(underTest.isUpdating$).toBeDefined();
        expect(underTest.isClearing$).toBeDefined();
        expect(underTest.error$).toBeDefined();
        expect(underTest.lastUpdated$).toBeDefined();
        expect(underTest.isAnyOperationInProgress$).toBeDefined();
    });

    it('Method clearFilterPreferences SHOULD dispatch clear action WHEN called', () => {
        // when
        underTest.clearFilterPreferences();

        // then
        expect(mockStore.dispatch).toHaveBeenCalledWith(
            FilterPreferencesActions.clearFilterPreferences()
        );
    });

    it('Method loadFilterPreferences SHOULD dispatch load action WHEN called', () => {
        // when
        underTest.loadFilterPreferences(ReportType.CONVERSION_REPORT);

        // then
        expect(mockStore.dispatch).toHaveBeenCalledWith(
            FilterPreferencesActions.loadFilterPreferences({ reportType: ReportType.CONVERSION_REPORT })
        );
    });

    it('Method getSessionFilterPreferences SHOULD return parsed field names WHEN valid data exists in sessionStorage', () => {
        // given
        const fieldNames = ['browser', 'city'];
        spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify(fieldNames));

        // when
        const result = underTest.getSessionFilterPreferences();

        // then
        expect(result).toEqual(fieldNames);
    });

    it('Method getSessionFilterPreferences SHOULD return empty array WHEN no data exists in sessionStorage', () => {
        // given
        spyOn(sessionStorage, 'getItem').and.returnValue(null);

        // when
        const result = underTest.getSessionFilterPreferences();

        // then
        expect(result).toEqual([]);
    });

    it('Method getSessionFilterPreferences SHOULD return empty array WHEN sessionStorage contains empty string', () => {
        // given
        spyOn(sessionStorage, 'getItem').and.returnValue('');

        // when
        const result = underTest.getSessionFilterPreferences();

        // then
        expect(result).toEqual([]);
    });

    it('Method getSessionFilterPreferences SHOULD handle invalid JSON gracefully WHEN sessionStorage contains invalid data', () => {
        // given
        spyOn(sessionStorage, 'getItem').and.returnValue('invalid json');
        spyOn(sessionStorage, 'removeItem').and.stub();
        spyOn(console, 'warn').and.stub();

        // when
        const result = underTest.getSessionFilterPreferences();

        // then
        expect(result).toEqual([]);
        expect(sessionStorage.removeItem).toHaveBeenCalledWith(sessionStorageName.campaignConversionFilterTabsKey);
        expect(console.warn).toHaveBeenCalledWith('Failed to load filter preferences from sessionStorage:', jasmine.any(Error));
    });

    it('Method getSessionFilterPreferences SHOULD handle non-array data gracefully WHEN sessionStorage contains non-array data', () => {
        // given
        spyOn(sessionStorage, 'getItem').and.returnValue('"not an array"');

        // when
        const result = underTest.getSessionFilterPreferences();

        // then
        expect(result).toEqual([]);
    });

    it('Method getSessionFilterPreferences SHOULD handle non-string field names gracefully WHEN sessionStorage contains non-string elements', () => {
        // given
        const invalidFieldNames = [123, 'browser', null];
        spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify(invalidFieldNames));

        // when
        const result = underTest.getSessionFilterPreferences();

        // then
        expect(result).toEqual([]);
    });

    it('Method getSessionFilterPreferences SHOULD handle legacy SessionFilterPreferences format WHEN sessionStorage contains old format', () => {
        // given
        const legacyPrefs: SessionFilterPreferences = {
            fieldNames: ['browser', 'city'],
            lastUpdated: '2023-01-01T00:00:00Z'
        };
        spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify(legacyPrefs));

        // when
        const result = underTest.getSessionFilterPreferences();

        // then
        expect(result).toEqual(['browser', 'city']);
    });

    it('Method initializeFilterPreferences SHOULD dispatch initializeFromSessionStorage WHEN session data exists', () => {
        // given
        const sessionPrefs = ['browser', 'city'];
        spyOn(underTest, 'getSessionFilterPreferences').and.returnValue(sessionPrefs);
        spyOn(underTest as any, 'hasSessionStorageData').and.returnValue(true);

        // when
        underTest.initializeFilterPreferences(ReportType.CONVERSION_REPORT);

        // then
        expect(mockStore.dispatch).toHaveBeenCalledWith(
            FilterPreferencesActions.initializeFromSessionStorage({ fieldNames: sessionPrefs })
        );
    });

    it('Method initializeFilterPreferences SHOULD call loadFilterPreferences WHEN no session data exists', () => {
        // given
        spyOn(underTest, 'getSessionFilterPreferences').and.returnValue([]);
        spyOn(underTest as any, 'hasSessionStorageData').and.returnValue(false);
        spyOn(underTest, 'loadFilterPreferences').and.stub();

        // when
        underTest.initializeFilterPreferences(ReportType.CONVERSION_REPORT);

        // then
        expect(underTest.loadFilterPreferences).toHaveBeenCalled();
    });

    it('Method hasSessionStorageData SHOULD return true WHEN sessionStorage has data', () => {
        // given
        spyOn(sessionStorage, 'getItem').and.returnValue('["browser", "city"]');

        // when
        const result = (underTest as any).hasSessionStorageData();

        // then
        expect(result).toBe(true);
    });

    it('Method hasSessionStorageData SHOULD return false WHEN sessionStorage is empty', () => {
        // given
        spyOn(sessionStorage, 'getItem').and.returnValue('');

        // when
        const result = (underTest as any).hasSessionStorageData();

        // then
        expect(result).toBe(false);
    });

    it('Method hasSessionStorageData SHOULD return false WHEN sessionStorage is null', () => {
        // given
        spyOn(sessionStorage, 'getItem').and.returnValue(null);

        // when
        const result = (underTest as any).hasSessionStorageData();

        // then
        expect(result).toBe(false);
    });

    it('Method hasSessionStorageData SHOULD handle sessionStorage errors gracefully WHEN sessionStorage fails', () => {
        // given
        spyOn(sessionStorage, 'getItem').and.throwError('Storage error');

        // when
        const result = (underTest as any).hasSessionStorageData();

        // then
        expect(result).toBe(false);
    });

    it('Method updateSessionStorage SHOULD dispatch updateSessionStorage action WHEN called', () => {
        // given
        const fieldNames = ['browser', 'city'];

        // when
        underTest.updateSessionStorage(fieldNames);

        // then
        expect(mockStore.dispatch).toHaveBeenCalledWith(
            FilterPreferencesActions.updateSessionStorage({ fieldNames })
        );
    });

    it('Method clearSessionStorage SHOULD dispatch clearSessionStorage action WHEN called', () => {
        // when
        underTest.clearSessionStorage();

        // then
        expect(mockStore.dispatch).toHaveBeenCalledWith(
            FilterPreferencesActions.clearSessionStorage()
        );
    });

    it('Method getSessionFilterPreferences SHOULD handle sessionStorage errors gracefully WHEN sessionStorage throws error', () => {
        // given
        spyOn(sessionStorage, 'getItem').and.throwError('Storage error');
        spyOn(console, 'warn').and.stub();

        // when
        const result = underTest.getSessionFilterPreferences();

        // then
        expect(result).toEqual([]);
        expect(console.warn).toHaveBeenCalledWith('Failed to load filter preferences from sessionStorage:', jasmine.any(Error));
    });

    it('Method getSessionFilterPreferences SHOULD handle whitespace-only sessionStorage gracefully WHEN sessionStorage contains only whitespace', () => {
        // given
        spyOn(sessionStorage, 'getItem').and.returnValue('   ');

        // when
        const result = underTest.getSessionFilterPreferences();

        // then
        expect(result).toEqual([]);
    });

    it('Method getSessionFilterPreferences SHOULD handle empty array in sessionStorage WHEN sessionStorage contains empty array', () => {
        // given
        const emptyArray: string[] = [];
        spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify(emptyArray));

        // when
        const result = underTest.getSessionFilterPreferences();

        // then
        expect(result).toEqual([]);
    });

    it('Method getSessionFilterPreferences SHOULD handle mixed data types in legacy format WHEN sessionStorage contains mixed data', () => {
        // given
        const mixedData = {
            fieldNames: ['browser', 123, null, 'city'],
            lastUpdated: '2023-01-01T00:00:00Z'
        };
        spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify(mixedData));

        // when
        const result = underTest.getSessionFilterPreferences();

        // then
        expect(result).toEqual(['browser', 'city']); // Should filter out non-string values
    });

    it('Method getSessionFilterPreferences SHOULD handle null fieldNames in legacy format WHEN sessionStorage contains null fieldNames', () => {
        // given
        const nullFieldNames = {
            fieldNames: null,
            lastUpdated: '2023-01-01T00:00:00Z'
        };
        spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify(nullFieldNames));

        // when
        const result = underTest.getSessionFilterPreferences();

        // then
        expect(result).toEqual([]);
    });

    it('Method getSessionFilterPreferences SHOULD handle undefined fieldNames in legacy format WHEN sessionStorage contains undefined fieldNames', () => {
        // given
        const undefinedFieldNames = {
            fieldNames: undefined,
            lastUpdated: '2023-01-01T00:00:00Z'
        };
        spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify(undefinedFieldNames));

        // when
        const result = underTest.getSessionFilterPreferences();

        // then
        expect(result).toEqual([]);
    });

    it('Method getSessionFilterPreferences SHOULD handle non-array fieldNames in legacy format WHEN sessionStorage contains non-array fieldNames', () => {
        // given
        const nonArrayFieldNames = {
            fieldNames: 'not an array',
            lastUpdated: '2023-01-01T00:00:00Z'
        };
        spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify(nonArrayFieldNames));

        // when
        const result = underTest.getSessionFilterPreferences();

        // then
        expect(result).toEqual([]);
    });

    it('Method initializeFilterPreferences SHOULD handle empty session preferences WHEN session data is empty array', () => {
        // given
        const emptySessionPrefs: string[] = [];
        spyOn(underTest, 'getSessionFilterPreferences').and.returnValue(emptySessionPrefs);
        spyOn(underTest as any, 'hasSessionStorageData').and.returnValue(true);

        // when
        underTest.initializeFilterPreferences(ReportType.CONVERSION_REPORT);

        // then
        expect(mockStore.dispatch).toHaveBeenCalledWith(
            FilterPreferencesActions.initializeFromSessionStorage({ fieldNames: emptySessionPrefs })
        );
    });

    it('Method updateSessionStorage SHOULD handle empty field names array WHEN called with empty array', () => {
        // given
        const emptyFieldNames: string[] = [];

        // when
        underTest.updateSessionStorage(emptyFieldNames);

        // then
        expect(mockStore.dispatch).toHaveBeenCalledWith(
            FilterPreferencesActions.updateSessionStorage({ fieldNames: emptyFieldNames })
        );
    });
});