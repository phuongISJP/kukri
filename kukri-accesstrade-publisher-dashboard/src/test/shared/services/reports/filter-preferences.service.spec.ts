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

        it('Method saveFieldNames SHOULD handle errors gracefully WHEN sessionStorage fails', () => {
            // given
            const fieldNames = ['browser', 'city'];
            const storageKey = 'test-key';
            spyOn(sessionStorage, 'setItem').and.throwError('Storage error');
            spyOn(console, 'warn').and.stub();

            // when
            underTest.saveFieldNames(fieldNames, storageKey);

            // then
            expect(console.warn).toHaveBeenCalledWith('Failed to save field names to sessionStorage:', jasmine.any(Error));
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

        it('Method loadFieldNames SHOULD return empty array WHEN called with empty string', () => {
            // given
            const storageKey = 'test-key';
            sessionStorage.setItem(storageKey, '');

            // when
            const result = underTest.loadFieldNames(storageKey);

            // then
            expect(result).toEqual([]);
        });

        it('Method loadFieldNames SHOULD return empty array WHEN called with non-array data', () => {
            // given
            const storageKey = 'test-key';
            sessionStorage.setItem(storageKey, JSON.stringify('not an array'));

            // when
            const result = underTest.loadFieldNames(storageKey);

            // then
            expect(result).toEqual([]);
        });

        it('Method loadFieldNames SHOULD return empty array WHEN array contains non-string values', () => {
            // given
            const storageKey = 'test-key';
            sessionStorage.setItem(storageKey, JSON.stringify(['browser', 123, null]));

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

        it('Method hasData SHOULD return false WHEN called with empty string', () => {
            // given
            const storageKey = 'test-key';
            sessionStorage.setItem(storageKey, '   ');

            // when
            const result = underTest.hasData(storageKey);

            // then
            expect(result).toBe(false);
        });

        it('Method hasData SHOULD return false WHEN sessionStorage throws error', () => {
            // given
            const storageKey = 'test-key';
            spyOn(sessionStorage, 'getItem').and.throwError('Storage error');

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

        it('Method clearData SHOULD handle errors gracefully WHEN sessionStorage fails', () => {
            // given
            const storageKey = 'test-key';
            spyOn(sessionStorage, 'removeItem').and.throwError('Storage error');
            spyOn(console, 'warn').and.stub();

            // when
            underTest.clearData(storageKey);

            // then
            expect(console.warn).toHaveBeenCalledWith('Failed to clear sessionStorage data:', jasmine.any(Error));
        });
    });

    describe('Campaign Conversion Specific Methods', () => {
        beforeEach(() => {
            sessionStorage.clear();
        });

        it('Method saveCampaignConversionFilters SHOULD save field names WHEN called', () => {
            // given
            const fieldNames = ['browser', 'city'];

            // when
            underTest.saveCampaignConversionFilters(fieldNames);

            // then
            const saved = sessionStorage.getItem('campaignConversionFilterTabs');
            expect(JSON.parse(saved!)).toEqual(fieldNames);
        });

        it('Method loadCampaignConversionFilters SHOULD load field names WHEN called', () => {
            // given
            const fieldNames = ['browser', 'city'];
            sessionStorage.setItem('campaignConversionFilterTabs', JSON.stringify(fieldNames));

            // when
            const result = underTest.loadCampaignConversionFilters();

            // then
            expect(result).toEqual(fieldNames);
        });

        it('Method hasCampaignConversionData SHOULD return true WHEN data exists', () => {
            // given
            sessionStorage.setItem('campaignConversionFilterTabs', JSON.stringify(['browser']));

            // when
            const result = underTest.hasCampaignConversionData();

            // then
            expect(result).toBe(true);
        });

        it('Method hasCampaignConversionData SHOULD return false WHEN no data exists', () => {
            // when
            const result = underTest.hasCampaignConversionData();

            // then
            expect(result).toBe(false);
        });

        it('Method clearCampaignConversionFilters SHOULD clear data WHEN called', () => {
            // given
            sessionStorage.setItem('campaignConversionFilterTabs', JSON.stringify(['browser']));

            // when
            underTest.clearCampaignConversionFilters();

            // then
            expect(sessionStorage.getItem('campaignConversionFilterTabs')).toBeNull();
        });
    });

    describe('Dynamic Columns Generation', () => {
        it('Method generateDynamicColumns SHOULD return empty array WHEN conversionReport is null', () => {
            // given
            const conversionReport = null as any;
            const selectedFilterTabs = [];

            // when
            const result = underTest.generateDynamicColumns(conversionReport, selectedFilterTabs);

            // then
            expect(result).toEqual([]);
        });

        it('Method generateDynamicColumns SHOULD return empty array WHEN no array fields are selected', () => {
            // given
            const conversionReport = {
                verificationId: 'test-id',
                status: 'APPROVED',
                utmSubId: [{name: 'utm1', value: 'value1'}]
            } as any;
            const selectedFilterTabs = [{key: 'browser', name: 'Browser', selected: true}];

            // when
            const result = underTest.generateDynamicColumns(conversionReport, selectedFilterTabs);

            // then
            expect(result).toEqual([]);
        });

        it('Method generateDynamicColumns SHOULD return dynamic columns WHEN array fields are selected', () => {
            // given
            const conversionReport = {
                verificationId: 'test-id',
                status: 'APPROVED',
                utmSubId: [{name: 'utm1', value: 'value1'}, {name: 'utm2', value: 'value2'}]
            } as any;
            const selectedFilterTabs = [{key: 'utmSubId', name: 'UTM Sub ID', selected: true}];

            // when
            const result = underTest.generateDynamicColumns(conversionReport, selectedFilterTabs);

            // then
            expect(result.length).toBe(2);
            expect(result[0].name).toBe('utm1');
            expect(result[0].sourceField).toBe('utmSubId');
            expect(result[1].name).toBe('utm2');
        });

        it('Method generateDynamicColumns SHOULD handle multiple array fields WHEN multiple array fields are selected', () => {
            // given
            const conversionReport = {
                verificationId: 'test-id',
                status: 'APPROVED',
                utmSubId: [{name: 'utm1', value: 'value1'}],
                targetSubId: [{name: 'target1', value: 'value2'}]
            } as any;
            const selectedFilterTabs = [
                {key: 'utmSubId', name: 'UTM Sub ID', selected: true},
                {key: 'targetSubId', name: 'Target Sub ID', selected: true}
            ];

            // when
            const result = underTest.generateDynamicColumns(conversionReport, selectedFilterTabs);

            // then
            expect(result.length).toBe(2);
        });

        it('Method generateDynamicColumns SHOULD remove duplicate columns WHEN same name appears in multiple fields', () => {
            // given
            const conversionReport = {
                verificationId: 'test-id',
                status: 'APPROVED',
                utmSubId: [{name: 'param1', value: 'value1'}],
                targetSubId: [{name: 'param1', value: 'value2'}]
            } as any;
            const selectedFilterTabs = [
                {key: 'utmSubId', name: 'UTM Sub ID', selected: true},
                {key: 'targetSubId', name: 'Target Sub ID', selected: true}
            ];

            // when
            const result = underTest.generateDynamicColumns(conversionReport, selectedFilterTabs);

            // then
            expect(result.length).toBe(1);
            expect(result[0].name).toBe('param1');
        });

        it('Method generateDynamicColumns SHOULD sort columns by name WHEN columns are generated', () => {
            // given
            const conversionReport = {
                verificationId: 'test-id',
                status: 'APPROVED',
                utmSubId: [{name: 'zebra', value: 'v1'}, {name: 'alpha', value: 'v2'}, {name: 'beta', value: 'v3'}]
            } as any;
            const selectedFilterTabs = [{key: 'utmSubId', name: 'UTM Sub ID', selected: true}];

            // when
            const result = underTest.generateDynamicColumns(conversionReport, selectedFilterTabs);

            // then
            expect(result.length).toBe(3);
            expect(result[0].name).toBe('alpha');
            expect(result[1].name).toBe('beta');
            expect(result[2].name).toBe('zebra');
        });

        it('Method generateDynamicColumns SHOULD skip items without name WHEN name is missing', () => {
            // given
            const conversionReport = {
                verificationId: 'test-id',
                status: 'APPROVED',
                utmSubId: [{name: 'utm1', value: 'v1'}, {value: 'v2'}, {name: null, value: 'v3'}]
            } as any;
            const selectedFilterTabs = [{key: 'utmSubId', name: 'UTM Sub ID', selected: true}];

            // when
            const result = underTest.generateDynamicColumns(conversionReport, selectedFilterTabs);

            // then
            expect(result.length).toBe(1);
            expect(result[0].name).toBe('utm1');
        });
    });

    describe('Array Field Check', () => {
        it('Method isArrayField SHOULD return true WHEN key is an array field', () => {
            // when
            const result1 = underTest.isArrayField('utmSubId');
            const result2 = underTest.isArrayField('targetSubId');
            const result3 = underTest.isArrayField('optSubId');
            const result4 = underTest.isArrayField('customSubId');

            // then
            expect(result1).toBe(true);
            expect(result2).toBe(true);
            expect(result3).toBe(true);
            expect(result4).toBe(true);
        });

        it('Method isArrayField SHOULD return false WHEN key is not an array field', () => {
            // when
            const result1 = underTest.isArrayField('browser');
            const result2 = underTest.isArrayField('city');
            const result3 = underTest.isArrayField('country');

            // then
            expect(result1).toBe(false);
            expect(result2).toBe(false);
            expect(result3).toBe(false);
        });
    });

    describe('Filter Tabs Disabled State Update', () => {
        it('Method updateFilterTabsDisabledState SHOULD disable all array fields WHEN data is null', () => {
            // given
            const filterTabs = [
                {key: 'browser', name: 'Browser', selected: false, disabled: false},
                {key: 'utmSubId', name: 'UTM Sub ID', selected: false, disabled: false}
            ];
            const data = null;

            // when
            const result = underTest.updateFilterTabsDisabledState(filterTabs, data);

            // then
            const utmTab = result.find(tab => tab.key === 'utmSubId');
            expect(utmTab?.disabled).toBe(true);
        });

        it('Method updateFilterTabsDisabledState SHOULD disable all array fields WHEN data is empty', () => {
            // given
            const filterTabs = [
                {key: 'browser', name: 'Browser', selected: false, disabled: false},
                {key: 'utmSubId', name: 'UTM Sub ID', selected: false, disabled: false}
            ];
            const data: any[] = [];

            // when
            const result = underTest.updateFilterTabsDisabledState(filterTabs, data);

            // then
            const utmTab = result.find(tab => tab.key === 'utmSubId');
            expect(utmTab?.disabled).toBe(true);
        });

        it('Method updateFilterTabsDisabledState SHOULD enable array fields WHEN data has values', () => {
            // given
            const filterTabs = [
                {key: 'browser', name: 'Browser', selected: false, disabled: false},
                {key: 'utmSubId', name: 'UTM Sub ID', selected: false, disabled: true}
            ];
            const data = [{
                utmSubId: [{name: 'utm1', value: 'value1'}]
            }] as any[];

            // when
            const result = underTest.updateFilterTabsDisabledState(filterTabs, data);

            // then
            const utmTab = result.find(tab => tab.key === 'utmSubId');
            expect(utmTab?.disabled).toBe(false);
        });

        it('Method updateFilterTabsDisabledState SHOULD disable array fields and unselect WHEN field is empty and previously selected', () => {
            // given
            const filterTabs = [
                {key: 'utmSubId', name: 'UTM Sub ID', selected: true, disabled: false}
            ];
            const data = [{
                utmSubId: []
            }] as any[];

            // when
            const result = underTest.updateFilterTabsDisabledState(filterTabs, data);

            // then
            const utmTab = result.find(tab => tab.key === 'utmSubId');
            expect(utmTab?.disabled).toBe(true);
            expect(utmTab?.selected).toBe(false);
        });

        it('Method updateFilterTabsDisabledState SHOULD sort tabs with disabled at end WHEN called', () => {
            // given
            const filterTabs = [
                {key: 'utmSubId', name: 'UTM Sub ID', selected: false, disabled: false},
                {key: 'browser', name: 'Browser', selected: false, disabled: false},
                {key: 'targetSubId', name: 'Target Sub ID', selected: false, disabled: false}
            ];
            const data = [{
                utmSubId: [{name: 'utm1', value: 'value1'}]
            }] as any[];

            // when
            const result = underTest.updateFilterTabsDisabledState(filterTabs, data);

            // then
            const enabledCount = result.filter(tab => !tab.disabled).length;
            const disabledCount = result.filter(tab => tab.disabled).length;
            // Check that enabled tabs come before disabled tabs
            for (let i = 0; i < enabledCount; i++) {
                expect(result[i].disabled).toBe(false);
            }
            for (let i = enabledCount; i < result.length; i++) {
                expect(result[i].disabled).toBe(true);
            }
        });
    });

    describe('Sort Filter Tabs', () => {
        it('Method sortFilterTabs SHOULD move disabled tabs to end WHEN called', () => {
            // given
            const filterTabs = [
                {key: 'utmSubId', name: 'UTM Sub ID', selected: false, disabled: true},
                {key: 'browser', name: 'Browser', selected: false, disabled: false},
                {key: 'targetSubId', name: 'Target Sub ID', selected: false, disabled: true},
                {key: 'city', name: 'City', selected: false, disabled: false}
            ];

            // when
            const result = underTest.sortFilterTabs(filterTabs);

            // then
            expect(result[0].disabled).toBe(false);
            expect(result[1].disabled).toBe(false);
            expect(result[2].disabled).toBe(true);
            expect(result[3].disabled).toBe(true);
        });

        it('Method sortFilterTabs SHOULD preserve order within enabled/disabled groups WHEN called', () => {
            // given
            const filterTabs = [
                {key: 'browser', name: 'Browser', selected: false, disabled: false},
                {key: 'city', name: 'City', selected: false, disabled: false}
            ];

            // when
            const result = underTest.sortFilterTabs(filterTabs);

            // then
            expect(result[0].key).toBe('browser');
            expect(result[1].key).toBe('city');
        });

        it('Method sortFilterTabs SHOULD not modify original array WHEN called', () => {
            // given
            const filterTabs = [
                {key: 'utmSubId', name: 'UTM Sub ID', selected: false, disabled: true},
                {key: 'browser', name: 'Browser', selected: false, disabled: false}
            ];
            const originalFirstKey = filterTabs[0].key;

            // when
            underTest.sortFilterTabs(filterTabs);

            // then
            expect(filterTabs[0].key).toBe(originalFirstKey);
        });
    });

    describe('Session Storage Edge Cases', () => {
        beforeEach(() => {
            sessionStorage.clear();
        });

        it('Method getSessionFilterPreferences SHOULD handle SessionFilterPreferences format WHEN stored data is object', () => {
            // given
            const sessionPrefs = {
                fieldNames: ['browser', 'city', 'country']
            };
            spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify(sessionPrefs));

            // when
            const result = underTest.getSessionFilterPreferences();

            // then
            expect(result).toEqual(['browser', 'city', 'country']);
        });

        it('Method getSessionFilterPreferences SHOULD filter non-string values WHEN SessionFilterPreferences contains invalid values', () => {
            // given
            const sessionPrefs = {
                fieldNames: ['browser', 123, 'city', null, 'country']
            };
            spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify(sessionPrefs));

            // when
            const result = underTest.getSessionFilterPreferences();

            // then
            expect(result).toEqual(['browser', 'city', 'country']);
        });

        it('Method getSessionFilterPreferences SHOULD remove invalid data WHEN JSON parsing fails', () => {
            // given
            spyOn(sessionStorage, 'getItem').and.returnValue('invalid json');
            spyOn(sessionStorage, 'removeItem').and.stub();
            spyOn(console, 'warn').and.stub();

            // when
            const result = underTest.getSessionFilterPreferences();

            // then
            expect(result).toEqual([]);
            expect(sessionStorage.removeItem).toHaveBeenCalledWith('campaignConversionFilterTabs');
            expect(console.warn).toHaveBeenCalledWith('Failed to load filter preferences from sessionStorage:', jasmine.any(Error));
        });

        it('Method getSessionFilterPreferences SHOULD return empty array WHEN stored data is whitespace', () => {
            // given
            spyOn(sessionStorage, 'getItem').and.returnValue('   ');

            // when
            const result = underTest.getSessionFilterPreferences();

            // then
            expect(result).toEqual([]);
        });
    });
});
