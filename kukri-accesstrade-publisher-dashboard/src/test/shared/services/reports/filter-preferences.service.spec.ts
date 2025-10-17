/**
 * Filter Preferences Service Tests
 * Tests for all filter preferences service methods
 */

import { inject, TestBed } from '@angular/core/testing';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';
import { FilterPreferencesService } from 'src/app';

export class MockStore {
    select(): any {
        return null;
    }

    dispatch(): void {}
}

describe('FilterPreferencesService Test', () => {
    let underTest: FilterPreferencesService;
    let mockStore = new MockStore();

    beforeEach(() => {
        mockStore = {
            select: jasmine.createSpy('select').and.returnValue(of([])),
            dispatch: jasmine.createSpy('dispatch')
        };

        TestBed.configureTestingModule({
            providers: [
                { provide: Store, useValue: mockStore }
            ]
        });
    });

    beforeEach(inject([Store], (store: Store<any>) => {
        underTest = new FilterPreferencesService(store);
    }));

    describe('Service Initialization', () => {
        it('SHOULD be created WHEN service is instantiated', () => {
            // then
            expect(underTest).toBeTruthy();
        });
    });

    describe('Observable Properties', () => {
        it('SHOULD expose filterPreferences$ observable WHEN service is created', () => {
            // given
            const expectedFieldNames = ['browser', 'city'];
            mockStore.select = jasmine.createSpy('select').and.returnValue(of(expectedFieldNames));
            underTest = new FilterPreferencesService(mockStore as any);

            // when
            underTest.filterPreferences$.subscribe(fieldNames => {
                // then
                expect(fieldNames).toEqual(expectedFieldNames);
            });
        });

        it('SHOULD expose isLoading$ observable WHEN service is created', () => {
            // given
            mockStore.select = jasmine.createSpy('select').and.returnValue(of(true));
            underTest = new FilterPreferencesService(mockStore as any);

            // when
            underTest.isLoading$.subscribe(isLoading => {
                // then
                expect(isLoading).toBe(true);
            });
        });

        it('SHOULD expose isUpdating$ observable WHEN service is created', () => {
            // given
            mockStore.select = jasmine.createSpy('select').and.returnValue(of(true));
            underTest = new FilterPreferencesService(mockStore as any);

            // when
            underTest.isUpdating$.subscribe(isUpdating => {
                // then
                expect(isUpdating).toBe(true);
            });
        });

        it('SHOULD expose isDeleting$ observable WHEN service is created', () => {
            // given
            mockStore.select = jasmine.createSpy('select').and.returnValue(of(true));
            underTest = new FilterPreferencesService(mockStore as any);

            // when
            underTest.isDeleting$.subscribe(isDeleting => {
                // then
                expect(isDeleting).toBe(true);
            });
        });

        it('SHOULD expose isClearing$ observable WHEN service is created', () => {
            // given
            mockStore.select = jasmine.createSpy('select').and.returnValue(of(true));
            underTest = new FilterPreferencesService(mockStore as any);

            // when
            underTest.isClearing$.subscribe(isClearing => {
                // then
                expect(isClearing).toBe(true);
            });
        });

        it('SHOULD expose error$ observable WHEN service is created', () => {
            // given
            const error = 'Test error';
            mockStore.select = jasmine.createSpy('select').and.returnValue(of(error));
            underTest = new FilterPreferencesService(mockStore as any);

            // when
            underTest.error$.subscribe(errorValue => {
                // then
                expect(errorValue).toBe(error);
            });
        });

        it('SHOULD expose lastUpdated$ observable WHEN service is created', () => {
            // given
            const lastUpdated = '2023-12-01T10:00:00.000Z';
            mockStore.select = jasmine.createSpy('select').and.returnValue(of(lastUpdated));
            underTest = new FilterPreferencesService(mockStore as any);

            // when
            underTest.lastUpdated$.subscribe(lastUpdatedValue => {
                // then
                expect(lastUpdatedValue).toBe(lastUpdated);
            });
        });

        it('SHOULD expose isAnyOperationInProgress$ observable WHEN service is created', () => {
            // given
            mockStore.select = jasmine.createSpy('select').and.returnValue(of(true));
            underTest = new FilterPreferencesService(mockStore as any);

            // when
            underTest.isAnyOperationInProgress$.subscribe(isInProgress => {
                // then
                expect(isInProgress).toBe(true);
            });
        });

        it('SHOULD expose shouldShowSaveFilter$ observable WHEN service is created', () => {
            // given
            mockStore.select = jasmine.createSpy('select').and.returnValue(of(true));
            underTest = new FilterPreferencesService(mockStore as any);

            // when
            underTest.shouldShowSaveFilter$.subscribe(shouldShow => {
                // then
                expect(shouldShow).toBe(true);
            });
        });
    });

    describe('Store Dispatch Methods', () => {
        it('Method updateFilterPreferences SHOULD dispatch updateFilterPreferences action WHEN called', () => {
            // given
            const reportType = 'CONVERSION_REPORT';
            const fieldNames = ['browser', 'city'];

            // when
            underTest.updateFilterPreferences(reportType as any, fieldNames);

            // then
            expect(mockStore.dispatch).toHaveBeenCalledWith({
                type: '[Filter Preferences] Update Filter Preferences',
                reportType,
                fieldNames
            });
        });

        it('Method deleteFilterPreferences SHOULD dispatch deleteFilterPreferences action WHEN called', () => {
            // given
            const reportType = 'CONVERSION_REPORT';

            // when
            underTest.deleteFilterPreferences(reportType as any);

            // then
            expect(mockStore.dispatch).toHaveBeenCalledWith({
                type: '[Filter Preferences] Delete Filter Preferences',
                reportType
            });
        });

        it('Method setShouldShowSaveFilter SHOULD dispatch setShouldShowSaveFilter action WHEN called', () => {
            // given
            const status = true;

            // when
            underTest.setShouldShowSaveFilter(status);

            // then
            expect(mockStore.dispatch).toHaveBeenCalledWith({
                type: '[Filter Preferences] Set Should Show Save Filter',
                shouldShow: status
            });
        });

        it('Method clearFilterPreferences SHOULD dispatch clearFilterPreferences action WHEN called', () => {
            // when
            underTest.clearFilterPreferences();

            // then
            expect(mockStore.dispatch).toHaveBeenCalledWith({
                type: '[Filter Preferences] Clear Filter Preferences'
            });
        });

        it('Method loadFilterPreferences SHOULD dispatch loadFilterPreferences action WHEN called', () => {
            // given
            const reportType = 'CONVERSION_REPORT';

            // when
            underTest.loadFilterPreferences(reportType as any);

            // then
            expect(mockStore.dispatch).toHaveBeenCalledWith({
                type: '[Filter Preferences] Load Filter Preferences',
                reportType
            });
        });

        it('Method clearFiltersButtonClicked SHOULD dispatch clearFiltersButtonClicked action WHEN called', () => {
            // when
            underTest.clearFiltersButtonClicked();

            // then
            expect(mockStore.dispatch).toHaveBeenCalledWith({
                type: '[Filter Preferences] Clear Filters Button Clicked'
            });
        });

        it('Method updateSessionStorage SHOULD dispatch updateSessionStorage action WHEN called', () => {
            // given
            const fieldNames = ['browser', 'city'];

            // when
            underTest.updateSessionStorage(fieldNames);

            // then
            expect(mockStore.dispatch).toHaveBeenCalledWith({
                type: '[Filter Preferences] Update Session Storage',
                fieldNames
            });
        });

        it('Method clearSessionStorage SHOULD dispatch clearSessionStorage action WHEN called', () => {
            // when
            underTest.clearSessionStorage();

            // then
            expect(mockStore.dispatch).toHaveBeenCalledWith({
                type: '[Filter Preferences] Clear Session Storage'
            });
        });
    });

    describe('Session Storage Methods', () => {
        beforeEach(() => {
            // Clear session storage before each test
            sessionStorage.clear();
        });

        it('Method getSessionFilterPreferences SHOULD return empty array WHEN called with no data', () => {
            // when
            const result = underTest.getSessionFilterPreferences();

            // then
            expect(result).toEqual([]);
        });

        it('Method getSessionFilterPreferences SHOULD return field names WHEN called with valid data', () => {
            // given
            const fieldNames = ['browser', 'city', 'country'];
            spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify(fieldNames));

            // when
            const result = underTest.getSessionFilterPreferences();

            // then
            expect(result).toEqual(fieldNames);
        });

        it('Method getSessionFilterPreferences SHOULD return empty array WHEN called with invalid data', () => {
            // given
            sessionStorage.setItem('campaignConversionFilterTabsKey', 'invalid json');

            // when
            const result = underTest.getSessionFilterPreferences();

            // then
            expect(result).toEqual([]);
        });

        it('Method initializeFilterPreferences SHOULD dispatch initializeFromSessionStorage action WHEN called with session data', () => {
            // given
            const reportType = 'CONVERSION_REPORT';
            const fieldNames = ['browser', 'city'];
            spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify(fieldNames));

            // when
            underTest.initializeFilterPreferences(reportType as any);

            // then
            expect(mockStore.dispatch).toHaveBeenCalledWith({
                type: '[Filter Preferences] Initialize From Session Storage',
                fieldNames
            });
        });

        it('Method initializeFilterPreferences SHOULD dispatch loadFilterPreferences action WHEN called without session data', () => {
            // given
            const reportType = 'CONVERSION_REPORT';

            // when
            underTest.initializeFilterPreferences(reportType as any);

            // then
            expect(mockStore.dispatch).toHaveBeenCalledWith({
                type: '[Filter Preferences] Load Filter Preferences',
                reportType
            });
        });
    });

    describe('Generic Session Storage Methods', () => {
        beforeEach(() => {
            sessionStorage.clear();
        });

        it('Method saveFieldNames SHOULD save field names WHEN called', () => {
            // given
            const fieldNames = ['browser', 'city'];
            const storageKey = 'test-key';

            // when
            underTest.saveFieldNames(fieldNames, storageKey);

            // then
            const saved = sessionStorage.getItem(storageKey);
            expect(JSON.parse(saved!)).toEqual(fieldNames);
        });

        it('Method loadFieldNames SHOULD load field names WHEN called with valid data', () => {
            // given
            const fieldNames = ['browser', 'city'];
            const storageKey = 'test-key';
            sessionStorage.setItem(storageKey, JSON.stringify(fieldNames));

            // when
            const result = underTest.loadFieldNames(storageKey);

            // then
            expect(result).toEqual(fieldNames);
        });

        it('Method loadFieldNames SHOULD return empty array WHEN called with invalid data', () => {
            // given
            const storageKey = 'test-key';
            sessionStorage.setItem(storageKey, 'invalid json');

            // when
            const result = underTest.loadFieldNames(storageKey);

            // then
            expect(result).toEqual([]);
        });

        it('Method hasData SHOULD return true WHEN called with existing data', () => {
            // given
            const storageKey = 'test-key';
            sessionStorage.setItem(storageKey, 'test data');

            // when
            const result = underTest.hasData(storageKey);

            // then
            expect(result).toBe(true);
        });

        it('Method hasData SHOULD return false WHEN called with no data', () => {
            // given
            const storageKey = 'test-key';

            // when
            const result = underTest.hasData(storageKey);

            // then
            expect(result).toBe(false);
        });

        it('Method clearData SHOULD clear data WHEN called', () => {
            // given
            const storageKey = 'test-key';
            sessionStorage.setItem(storageKey, 'test data');

            // when
            underTest.clearData(storageKey);

            // then
            expect(sessionStorage.getItem(storageKey)).toBeNull();
        });
    });
});
