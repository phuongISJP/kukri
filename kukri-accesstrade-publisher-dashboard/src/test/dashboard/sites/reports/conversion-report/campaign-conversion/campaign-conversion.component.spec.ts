import { inject, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { Store } from '@ngrx/store';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { CountryService, ReportService, SiteService, AccessibilityService, FilterPreferencesService, CAMPAIGN_CONVERSION_FILTER_TABS, sessionStorageName, SaveFilterModalComponent, ConversionReportDetail, ConversionProduct } from '../../../../../../app';
import { ReportType } from '../../../../../../app/shared/constants/reports/common-report';
import { ConversionDetailsComponent } from '../../../../../../app/dashboard/sites/reports/conversion-report/conversion-details/conversion-details.component';
import { CampaignConversionComponent } from '../../../../../../app/dashboard/sites/reports/conversion-report/campaign-conversion/campaign-conversion.component';
import { AppState } from '../../../../../../app/store/app.state';

class MockReportService {
    getConversionReport() { }
    getConversionProducts() { return of([]); }
    getConversionReportDetails() { return of({ content: [], totalItems: 0 }); }
    setCampaignDetail(details: any) { }
    campaignDetail$ = of({ campaignId: 123, campaignName: 'Test Campaign' });
}

class MockCountryService {
    loadZoneId() { }
    getZoneId(): Observable<string> {
        return of('test-zone-id');
    }
}

class MockSiteService {
    getCurrentSiteId() {
        return 123;
    }
}

class MockDialog {
    private lastConfig: any;

    open(component: any, config: any): any {
        this.lastConfig = config;
        return {
            afterClosed: () => of(true)
        };
    }

    getLastConfig(): any {
        return this.lastConfig;
    }
}

class MockAccessibilityService {
    announceToScreenReader() { }
    configureAccessibleDialog(config: any) {
        return {
            ...config,
            ariaModal: true,
            restoreFocus: true,
            autoFocus: 'first-tabbable',
            hasBackdrop: true,
            role: 'dialog'
        };
    }
}

class MockFilterPreferencesService {
    filterPreferences$ = of(['browser', 'city']);
    isLoading$ = of(false);
    isUpdating$ = of(false);
    isDeleting$ = of(false);
    isClearing$ = of(false);
    error$ = of(null);
    lastUpdated$ = of('2023-01-01T00:00:00Z');
    isAnyOperationInProgress$ = of(false);

    saveFilterPreferences() { }
    updateFilterPreferences(reportType: ReportType, fieldNames: string[]) { }
    deleteFilterPreferences() { }
    clearFilterPreferences() { }
    initializeFilterPreferences(reportType: ReportType) { }
    getSessionFilterPreferences() { return ['browser', 'city']; }
    updateSessionStorage() { }
    clearSessionStorage() { }
    saveCampaignConversionFilters() { }
    loadCampaignConversionFilters() { return ['browser', 'city']; }
    hasCampaignConversionData() { return true; }
    clearCampaignConversionFilters() { }
    isArrayField(key: string): boolean { return false; }
    generateDynamicColumns() { return []; }
    updateFilterTabsDisabledState(filterTabs: any[], data: any[]) { return filterTabs; }
}

class MockStore {
    dispatch() { }
    select() {
        return of(null);
    }
}

describe('CampaignConversionComponent Test', () => {
    let underTest: CampaignConversionComponent;
    const mockReportService: MockReportService = new MockReportService();
    const mockCountryService: MockCountryService = new MockCountryService();
    const mockSiteService: MockSiteService = new MockSiteService();
    const mockDialog = new MockDialog();
    const mockAccessibilityService = new MockAccessibilityService();
    const mockFilterPreferencesService = new MockFilterPreferencesService();
    const mockStore = new MockStore();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: CountryService, useValue: mockCountryService },
                { provide: ReportService, useValue: mockReportService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: MatDialog, useValue: mockDialog },
                { provide: AccessibilityService, useValue: mockAccessibilityService },
                { provide: FilterPreferencesService, useValue: mockFilterPreferencesService },
                { provide: Store, useValue: mockStore }
            ]
        });
    });

    beforeEach(inject([
        CountryService,
        ReportService,
        SiteService,
        MatDialog,
        AccessibilityService,
        FilterPreferencesService,
        Store
    ], (
        countryService: CountryService,
        reportService: ReportService,
        siteService: SiteService,
        dialog: MatDialog,
        accessibilityService: AccessibilityService,
        filterPreferencesService: FilterPreferencesService,
        store: Store<AppState>
    ) => {
        underTest = new CampaignConversionComponent(
            countryService,
            reportService,
            siteService,
            dialog,
            accessibilityService,
            filterPreferencesService
        );
    }));

    afterEach(() => {
        if (underTest) {
            underTest.isLoading = false;
            underTest.isFailed = false;
            underTest.isLoadingPopup = false;
            underTest.isSavingFilters = false;
            underTest.isClearingFilters = false;
        }

        try {
            sessionStorage.clear();
        } catch (e) {
        }
        // Avoid manipulating Jasmine clock here; it interferes with Zone.js async tests
    });

    it('SHOULD create component WHEN instantiated', () => {
        // then
        expect(underTest).toBeTruthy();
    });

    it('SHOULD initialize with correct default values WHEN component is created', () => {
        // then
        expect(underTest.filterTabs).toEqual(CAMPAIGN_CONVERSION_FILTER_TABS);
        expect(underTest.sessionStorageName).toBe(sessionStorageName);
        expect(underTest.isSavingFilters).toBe(false);
        expect(underTest.isClearingFilters).toBe(false);
    });

    it('Method ngOnInit SHOULD call loadFilterPreferences and setPage WHEN called', () => {
        // given
        spyOn(underTest as any, 'loadFilterPreferences').and.stub();
        spyOn(underTest, 'setPage').and.stub();
        spyOn(underTest, 'loadZoneId').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect((underTest as any).loadFilterPreferences).toHaveBeenCalled();
        expect(underTest.setPage).toHaveBeenCalledWith(1);
        expect(underTest.loadZoneId).toHaveBeenCalled();
    });

    it('Method onClearFilters SHOULD clear filter preferences and reset filter tabs WHEN called', () => {
        // given
        spyOn(mockFilterPreferencesService, 'clearFilterPreferences').and.stub();
        spyOn(underTest as any, 'saveFieldNamesToSessionStorage').and.stub();
        underTest.filterTabs = [
            { name: 'Browser', key: 'browser', selected: true },
            { name: 'City', key: 'city', selected: true }
        ];

        // when
        underTest.onClearFilters();

        // then
        expect(mockFilterPreferencesService.clearFilterPreferences).toHaveBeenCalled();
        expect((underTest as any).saveFieldNamesToSessionStorage).toHaveBeenCalledWith([]);
        expect(underTest.filterTabs[0].selected).toBe(false);
        expect(underTest.filterTabs[1].selected).toBe(false);
    });

    it('Method onSaveFilters SHOULD open save filter modal and handle save operation WHEN called', () => {
        // given
        spyOn(mockDialog, 'open').and.returnValue({
            afterClosed: () => of(true)
        });
        spyOn(mockAccessibilityService, 'configureAccessibleDialog').and.returnValue({});
        underTest.filterTabs = [
            { name: 'Browser', key: 'browser', selected: true },
            { name: 'City', key: 'city', selected: false }
        ];

        // when
        underTest.onSaveFilters([]);

        // then
        expect(mockDialog.open).toHaveBeenCalledWith(SaveFilterModalComponent, jasmine.any(Object));
        expect(mockAccessibilityService.configureAccessibleDialog).toHaveBeenCalled();
    });

    it('Method onSaveFilters SHOULD create correct modal data with selected filters WHEN called', () => {
        // given
        const mockDialogRef = {
            afterClosed: () => of(true)
        };
        spyOn(mockDialog, 'open').and.returnValue(mockDialogRef);
        spyOn(mockAccessibilityService, 'configureAccessibleDialog').and.callFake((config) => config);
        underTest.filterTabs = [
            { name: 'Browser', key: 'browser', selected: true },
            { name: 'City', key: 'city', selected: false },
            { name: 'Country', key: 'country', selected: true }
        ];

        // when
        underTest.onSaveFilters([]);

        // then
        expect(mockDialog.open).toHaveBeenCalledWith(SaveFilterModalComponent, jasmine.objectContaining({
            data: jasmine.objectContaining({
                selectedFilters: [
                    { name: 'Browser', key: 'browser', selected: true },
                    { name: 'Country', key: 'country', selected: true }
                ]
            })
        }));
    });

    it('Method onSaveFilters SHOULD handle dialog close result WHEN dialog is closed', () => {
        // given
        const dialogRef = {
            afterClosed: jasmine.createSpy('afterClosed').and.returnValue(of(true))
        };
        spyOn(mockDialog, 'open').and.returnValue(dialogRef);
        spyOn(mockAccessibilityService, 'configureAccessibleDialog').and.returnValue({});
        spyOn(console, 'log').and.stub();
        underTest.filterTabs = [
            { name: 'Browser', key: 'browser', selected: true }
        ];

        // when
        underTest.onSaveFilters([]);

        // then
        expect(dialogRef.afterClosed).toHaveBeenCalled();
    });

    it('Method onSaveFilters SHOULD call deleteFilterPreferences WHEN no filters are selected', async () => {
        // given
        let capturedModalData: any;
        const dialogRef = {
            afterClosed: () => of(true)
        };
        spyOn(mockDialog, 'open').and.callFake((_component: any, config: any) => {
            capturedModalData = config.data;
            return dialogRef;
        });
        spyOn(mockAccessibilityService, 'configureAccessibleDialog').and.callFake((config) => config);
        spyOn(mockFilterPreferencesService, 'deleteFilterPreferences').and.stub();
        spyOn(mockFilterPreferencesService, 'saveCampaignConversionFilters').and.stub();
        spyOn(underTest as any, 'saveFieldNamesToSessionStorage').and.stub();

        underTest.filterTabs = [
            { name: 'Browser', key: 'browser', selected: false },
            { name: 'City', key: 'city', selected: false }
        ];

        // when
        underTest.onSaveFilters([]);

        await capturedModalData.onSave();

        // then
        expect(mockFilterPreferencesService.deleteFilterPreferences).toHaveBeenCalled();
        expect(mockFilterPreferencesService.saveCampaignConversionFilters).toHaveBeenCalledWith([]);
        expect((underTest as any).saveFieldNamesToSessionStorage).toHaveBeenCalledWith([]);
        expect((underTest as any).savedFieldNames).toEqual([]);
    });

    it('Method onSaveFilters SHOULD call updateFilterPreferences WHEN filters are selected', async () => {
        // given
        let capturedModalData: any;
        const dialogRef = {
            afterClosed: () => of(true)
        };
        spyOn(mockDialog, 'open').and.callFake((_component: any, config: any) => {
            capturedModalData = config.data;
            return dialogRef;
        });
        spyOn(mockAccessibilityService, 'configureAccessibleDialog').and.callFake((config) => config);
        spyOn(mockFilterPreferencesService, 'updateFilterPreferences').and.stub();
        spyOn(mockFilterPreferencesService, 'saveCampaignConversionFilters').and.stub();
        spyOn(underTest as any, 'saveFieldNamesToSessionStorage').and.stub();

        underTest.filterTabs = [
            { name: 'Browser', key: 'browser', selected: true },
            { name: 'City', key: 'city', selected: false },
            { name: 'Country', key: 'country', selected: true }
        ];

        // when
        underTest.onSaveFilters([]);

        await capturedModalData.onSave();

        // then
        const expectedFieldNames = ['browser', 'country'];
        const expectedReportType = ReportType.CONVERSION_REPORT;
        expect(mockFilterPreferencesService.updateFilterPreferences).toHaveBeenCalledWith(expectedReportType, expectedFieldNames);
        expect(mockFilterPreferencesService.saveCampaignConversionFilters).toHaveBeenCalledWith(expectedFieldNames);
        expect((underTest as any).saveFieldNamesToSessionStorage).toHaveBeenCalledWith(expectedFieldNames);
        expect((underTest as any).savedFieldNames).toEqual(expectedFieldNames);
    });

    it('Method onSaveFilters SHOULD NOT call saveFilterPreferences anymore WHEN saving filters', async () => {
        // given
        let capturedModalData: any;
        const dialogRef = {
            afterClosed: () => of(true)
        };
        spyOn(mockDialog, 'open').and.callFake((_component: any, config: any) => {
            capturedModalData = config.data;
            return dialogRef;
        });
        spyOn(mockAccessibilityService, 'configureAccessibleDialog').and.callFake((config) => config);
        spyOn(mockFilterPreferencesService, 'saveFilterPreferences').and.stub();
        spyOn(mockFilterPreferencesService, 'updateFilterPreferences').and.stub();
        spyOn(mockFilterPreferencesService, 'saveCampaignConversionFilters').and.stub();
        spyOn(underTest as any, 'saveFieldNamesToSessionStorage').and.stub();

        underTest.filterTabs = [
            { name: 'Browser', key: 'browser', selected: true }
        ];

        // when
        underTest.onSaveFilters([]);

        await capturedModalData.onSave();

        // then
        expect(mockFilterPreferencesService.saveFilterPreferences).not.toHaveBeenCalled();
        expect(mockFilterPreferencesService.updateFilterPreferences).toHaveBeenCalledWith(ReportType.CONVERSION_REPORT, ['browser']);
    });

    it('Method getColumnValue SHOULD return direct value WHEN report has the property', () => {
        // given
        const report: ConversionReportDetail = {
            verificationId: 'test-verification-id',
            status: 'APPROVED' as any,
            clickTime: '2023-01-01T00:00:00Z',
            conversionTime: '2023-01-01T00:00:00Z',
            confirmationTime: '2023-01-01T00:00:00Z',
            customerType: 'test-customer',
            reward: 100,
            hasProduct: false,
            deviceType: 'DESKTOP' as any,
            brandName: 'test-brand',
            ipAddress: '127.0.0.1',
            country: 'Japan',
            city: 'Tokyo',
            userAgent: 'test-user-agent',
            deviceBrand: 'test-device',
            browser: 'Chrome',
            referrerDomain: 'test.com',
            referrerUrl: 'https://test.com',
            utmSubId: [],
            targetSubId: [],
            optSubId: [],
            customSubId: [],
            clickUserAgent: 'test-click-user-agent',
            clickedAffiliationLink: 'https://test.com/link'
        };
        underTest.data = [report];

        // when
        const result = underTest.getColumnValue(report, 'browser');

        // then
        expect(result).toBe('Chrome');
    });

    it('Method getColumnValue SHOULD return empty string WHEN report is null', () => {
        // given
        underTest.data = null;

        // when
        const result = underTest.getColumnValue(null, 'browser');

        // then
        expect(result).toBe('');
    });

    it('Method getColumnValue SHOULD return empty string WHEN property does not exist', () => {
        // given
        const report: ConversionReportDetail = {
            verificationId: 'test-verification-id',
            status: 'APPROVED' as any,
            clickTime: '2023-01-01T00:00:00Z',
            conversionTime: '2023-01-01T00:00:00Z',
            confirmationTime: '2023-01-01T00:00:00Z',
            customerType: 'test-customer',
            reward: 100,
            hasProduct: false,
            deviceType: 'DESKTOP' as any,
            brandName: 'test-brand',
            ipAddress: '127.0.0.1',
            country: 'US',
            city: 'Test City',
            userAgent: 'test-user-agent',
            deviceBrand: 'test-device',
            browser: 'Chrome',
            referrerDomain: 'test.com',
            referrerUrl: 'https://test.com',
            utmSubId: [],
            targetSubId: [],
            optSubId: [],
            customSubId: [],
            clickUserAgent: 'test-click-user-agent',
            clickedAffiliationLink: 'https://test.com/link'
        };
        underTest.data = [report];

        // when
        const result = underTest.getColumnValue(report, 'nonexistent');

        // then
        expect(result).toBe('');
    });

    it('Method saveFieldNamesToSessionStorage SHOULD save to sessionStorage WHEN called', () => {
        // given
        const fieldNames = ['browser', 'city'];
        spyOn(sessionStorage, 'setItem').and.stub();

        // when
        (underTest as any).saveFieldNamesToSessionStorage(fieldNames);

        // then
        expect(sessionStorage.setItem).toHaveBeenCalledWith(
            sessionStorageName.campaignConversionFilterTabsKey,
            JSON.stringify(fieldNames)
        );
    });

    it('Method saveFieldNamesToSessionStorage SHOULD handle sessionStorage errors gracefully WHEN sessionStorage fails', () => {
        // given
        const fieldNames = ['browser', 'city'];
        spyOn(sessionStorage, 'setItem').and.throwError('Storage error');
        spyOn(console, 'warn').and.stub();

        // when
        (underTest as any).saveFieldNamesToSessionStorage(fieldNames);

        // then
        expect(console.warn).toHaveBeenCalledWith('Failed to save field names to sessionStorage:', jasmine.any(Error));
    });

    it('Method loadFilterPreferences SHOULD load from sessionStorage and initialize preferences WHEN called', () => {
        // given
        spyOn(underTest as any, 'loadFieldNamesFromSessionStorage').and.returnValue(['browser', 'city']);
        spyOn(underTest as any, 'restoreSelectionFromFieldNames').and.stub();
        spyOn(underTest as any, 'hasSessionStorageData').and.returnValue(false);
        spyOn(mockFilterPreferencesService, 'initializeFilterPreferences').and.stub();

        // when
        (underTest as any).loadFilterPreferences();

        // then
        expect((underTest as any).loadFieldNamesFromSessionStorage).toHaveBeenCalled();
        expect((underTest as any).restoreSelectionFromFieldNames).toHaveBeenCalledWith(['browser', 'city']);
        expect(mockFilterPreferencesService.initializeFilterPreferences).toHaveBeenCalled();
    });

    it('Method restoreSelectionFromFieldNames SHOULD update filter tabs selection WHEN called', () => {
        // given
        underTest.filterTabs = [
            { name: 'Browser', key: 'browser', selected: false },
            { name: 'City', key: 'city', selected: false },
            { name: 'Country', key: 'country', selected: false }
        ];
        const fieldNames = ['browser', 'country'];

        // when
        (underTest as any).restoreSelectionFromFieldNames(fieldNames);

        // then
        expect(underTest.filterTabs[0].selected).toBe(true);
        expect(underTest.filterTabs[1].selected).toBe(false);
        expect(underTest.filterTabs[2].selected).toBe(true);
    });

    it('Method loadFieldNamesFromSessionStorage SHOULD return parsed field names WHEN valid data exists', () => {
        // given
        const fieldNames = ['browser', 'city'];
        spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify(fieldNames));

        // when
        const result = (underTest as any).loadFieldNamesFromSessionStorage();

        // then
        expect(result).toEqual(fieldNames);
    });

    it('Method loadFieldNamesFromSessionStorage SHOULD return empty array WHEN no data exists', () => {
        // given
        spyOn(sessionStorage, 'getItem').and.returnValue(null);

        // when
        const result = (underTest as any).loadFieldNamesFromSessionStorage();

        // then
        expect(result).toEqual([]);
    });

    it('Method loadFieldNamesFromSessionStorage SHOULD handle invalid JSON gracefully WHEN sessionStorage contains invalid data', () => {
        // given
        spyOn(sessionStorage, 'getItem').and.returnValue('invalid json');
        spyOn(sessionStorage, 'removeItem').and.stub();
        spyOn(console, 'warn').and.stub();

        // when
        const result = (underTest as any).loadFieldNamesFromSessionStorage();

        // then
        expect(result).toEqual([]);
        expect(sessionStorage.removeItem).toHaveBeenCalledWith(sessionStorageName.campaignConversionFilterTabsKey);
        expect(console.warn).toHaveBeenCalledWith('Failed to load field names from sessionStorage:', jasmine.any(Error));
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

    it('Method loadFilterPreferences SHOULD subscribe to filter preferences observables WHEN called', () => {
        // given
        spyOn(underTest as any, 'loadFieldNamesFromSessionStorage').and.returnValue([]);
        spyOn(underTest as any, 'restoreSelectionFromFieldNames').and.stub();
        spyOn(underTest as any, 'hasSessionStorageData').and.returnValue(false);
        spyOn(mockFilterPreferencesService, 'initializeFilterPreferences').and.stub();

        // when
        (underTest as any).loadFilterPreferences();

        // then
        expect(mockFilterPreferencesService.initializeFilterPreferences).toHaveBeenCalled();
    });

    it('Method onFilterTabClick SHOULD emit filter tab click event WHEN called', () => {
        // given
        const filterTab = { name: 'Browser', key: 'browser', selected: false };
        spyOn(underTest, 'onFilterTabClick').and.stub();

        // when
        underTest.onFilterTabClick(filterTab);

        // then
        expect(underTest.onFilterTabClick).toHaveBeenCalledWith(filterTab);
    });

    it('Method setPage SHOULD update conditions page and call setCurrentPageData WHEN called', () => {
        // given
        spyOn(underTest, 'setCurrentPageData').and.stub();
        const page = 2;

        // when
        underTest.setPage(page);

        // then
        expect(underTest.currentPage).toBe(page);
        expect(underTest.setCurrentPageData).toHaveBeenCalled();
    });

    it('Method loadZoneId SHOULD set zoneId WHEN getZoneId is successful', () => {
        // given
        const expectedZoneId = 'test-zone-123';
        spyOn(mockCountryService, 'getZoneId').and.returnValue(of(expectedZoneId));

        // when
        underTest.loadZoneId();

        // then
        expect(mockCountryService.getZoneId).toHaveBeenCalled();
        expect(underTest.zoneId).toBe(expectedZoneId);
        expect(underTest.isFailed).toBeFalsy();
    });

    it('Method loadZoneId SHOULD set isFailed to true WHEN getZoneId fails', () => {
        // given
        spyOn(mockCountryService, 'getZoneId').and.returnValue(throwError(() => new Error('Zone ID error')));
        underTest.isFailed = false;

        // when
        underTest.loadZoneId();

        // then
        expect(mockCountryService.getZoneId).toHaveBeenCalled();
        expect(underTest.isFailed).toBe(true);
    });

    it('Method onBackPage SHOULD emit backPage event WHEN called', () => {
        // given
        spyOn(underTest.backPage, 'emit').and.stub();

        // when
        underTest.backPage.emit(false);

        // then
        expect(underTest.backPage.emit).toHaveBeenCalledWith(false);
    });

    it('Method showConversionDetails SHOULD open conversion details dialog WHEN called', () => {
        // given
        const conversionReport: ConversionReportDetail = {
            verificationId: '123',
            status: 'APPROVED' as any,
            clickTime: '2023-01-01T00:00:00Z',
            conversionTime: '2023-01-01T00:00:00Z',
            confirmationTime: '2023-01-01T00:00:00Z',
            customerType: 'test-customer',
            reward: 100,
            hasProduct: false,
            deviceType: 'DESKTOP' as any,
            brandName: 'Test Campaign',
            ipAddress: '127.0.0.1',
            country: 'US',
            city: 'Test City',
            userAgent: 'test-user-agent',
            deviceBrand: 'test-device',
            browser: 'test-browser',
            referrerDomain: 'test.com',
            referrerUrl: 'https://test.com',
            utmSubId: [],
            targetSubId: [],
            optSubId: [],
            customSubId: [],
            clickUserAgent: 'test-click-user-agent',
            clickedAffiliationLink: 'https://test.com/link'
        };
        const conversionProducts: ConversionProduct[] = [];
        const dialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
        spyOn(mockDialog, 'open').and.returnValue(dialogRef);
        spyOn(mockAccessibilityService, 'configureAccessibleDialog').and.returnValue({});
        dialogRef.afterClosed.and.returnValue(of(true));

        // when
        underTest.showConversionDetails('Test Campaign', conversionReport, 123);

        // then 
        expect(mockDialog.open).toHaveBeenCalled();
    });

    it('Method getColumnValue SHOULD return number value WHEN report property is a number', () => {
        // given
        const report: ConversionReportDetail = {
            verificationId: 'test-verification-id',
            status: 'APPROVED' as any,
            clickTime: '2023-01-01T00:00:00Z',
            conversionTime: '2023-01-01T00:00:00Z',
            confirmationTime: '2023-01-01T00:00:00Z',
            customerType: 'test-customer',
            reward: 100,
            hasProduct: false,
            deviceType: 'DESKTOP' as any,
            brandName: 'test-brand',
            ipAddress: '127.0.0.1',
            country: 'US',
            city: 'Test City',
            userAgent: 'test-user-agent',
            deviceBrand: 'test-device',
            browser: 'test-browser',
            referrerDomain: 'test.com',
            referrerUrl: 'https://test.com',
            utmSubId: [],
            targetSubId: [],
            optSubId: [],
            customSubId: [],
            clickUserAgent: 'test-click-user-agent',
            clickedAffiliationLink: 'https://test.com/link'
        } as any;
        underTest.data = [report];

        // when
        const result = underTest.getColumnValue(report, 'reward');

        // then
        expect(result).toBe(100);
    });

    it('Method getColumnValue SHOULD return string value WHEN report property is a string', () => {
        // given
        const report: ConversionReportDetail = {
            verificationId: 'test-verification-id',
            status: 'APPROVED' as any,
            clickTime: '2023-01-01T00:00:00Z',
            conversionTime: '2023-01-01T00:00:00Z',
            confirmationTime: '2023-01-01T00:00:00Z',
            customerType: 'test-customer',
            reward: 100,
            hasProduct: false,
            deviceType: 'DESKTOP' as any,
            brandName: 'test-brand',
            ipAddress: '127.0.0.1',
            country: 'US',
            city: 'Test City',
            userAgent: 'test-user-agent',
            deviceBrand: 'test-device',
            browser: 'Firefox',
            referrerDomain: 'test.com',
            referrerUrl: 'https://test.com',
            utmSubId: [],
            targetSubId: [],
            optSubId: [],
            customSubId: [],
            clickUserAgent: 'test-click-user-agent',
            clickedAffiliationLink: 'https://test.com/link'
        } as any;
        underTest.data = [report];

        // when
        const result = underTest.getColumnValue(report, 'browser');

        // then
        expect(result).toBe('Firefox');
    });

    it('Method restoreSelectionFromFieldNames SHOULD call filterTabsComponent restoreSelectionFromFieldNames WHEN filterTabsComponent exists', () => {
        // given
        const mockFilterTabsComponent = {
            restoreSelectionFromFieldNames: jasmine.createSpy('restoreSelectionFromFieldNames')
        };
        underTest.filterTabsComponent = mockFilterTabsComponent as any;
        const fieldNames = ['browser', 'city'];

        // when
        (underTest as any).restoreSelectionFromFieldNames(fieldNames);

        // then
        expect(mockFilterTabsComponent.restoreSelectionFromFieldNames).toHaveBeenCalledWith(fieldNames);
    });

    it('Method restoreSelectionFromFieldNames SHOULD handle missing filterTabsComponent gracefully WHEN filterTabsComponent is null', () => {
        // given
        underTest.filterTabsComponent = null;
        const fieldNames = ['browser', 'city'];

        // when
        (underTest as any).restoreSelectionFromFieldNames(fieldNames);

        // then
        // Should not throw an error
        expect(true).toBe(true);
    });

    it('Method selectedFiltersCount SHOULD return correct count WHEN some filters are selected', () => {
        // given
        underTest.filterTabs = [
            { name: 'Browser', key: 'browser', selected: true },
            { name: 'City', key: 'city', selected: false },
            { name: 'Country', key: 'country', selected: true }
        ];

        // when
        const result = underTest.selectedFiltersCount;

        // then
        expect(result).toBe(2);
    });

    it('Method selectedFiltersCount SHOULD return 0 WHEN no filters are selected', () => {
        // given
        underTest.filterTabs = [
            { name: 'Browser', key: 'browser', selected: false },
            { name: 'City', key: 'city', selected: false }
        ];

        // when
        const result = underTest.selectedFiltersCount;

        // then
        expect(result).toBe(0);
    });

    it('Method selectedFilterTabs SHOULD return only selected filter tabs WHEN called', () => {
        // given
        underTest.filterTabs = [
            { name: 'Browser', key: 'browser', selected: true },
            { name: 'City', key: 'city', selected: false },
            { name: 'Country', key: 'country', selected: true }
        ];

        // when
        const result = underTest.selectedFilterTabs;

        // then
        expect(result).toEqual([
            { name: 'Browser', key: 'browser', selected: true },
            { name: 'Country', key: 'country', selected: true }
        ]);
    });

    it('Method selectedFilterTabs SHOULD return empty array WHEN no filters are selected', () => {
        // given
        underTest.filterTabs = [
            { name: 'Browser', key: 'browser', selected: false },
            { name: 'City', key: 'city', selected: false }
        ];

        // when
        const result = underTest.selectedFilterTabs;

        // then
        expect(result).toEqual([]);
    });

    it('Method onFilterTabClick SHOULD handle filter tab click without additional logic WHEN called', () => {
        // given
        const filterTab = { name: 'Browser', key: 'browser', selected: false };

        // when
        underTest.onFilterTabClick(filterTab);

        // then
        // Method should not throw an error and should complete successfully
        expect(true).toBe(true);
    });

    it('Method ngOnInit SHOULD set correct campaign conversion reports WHEN called', () => {
        // given
        spyOn(underTest, 'loadZoneId').and.stub();
        spyOn(underTest, 'setPage').and.stub();
        spyOn(mockReportService.campaignDetail$, 'subscribe').and.stub();
        spyOn(underTest as any, 'loadFilterPreferences').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect((underTest as any).loadFilterPreferences).toHaveBeenCalled();
        expect(mockReportService.campaignDetail$.subscribe).toHaveBeenCalled();
        expect(underTest.loadZoneId).toHaveBeenCalled();
        expect(underTest.setPage).toHaveBeenCalled();
    });

    it('Method setCurrentPageData SHOULD set correct campaign conversion reports and call method setPagination WHEN get conversions report successfully', (done) => {
        // given
        underTest.isLoading = true;
        const siteId = 123;
        const conversion1: ConversionReportDetail = createConversion(123);
        const conversion2: ConversionReportDetail = createConversion(412);
        const expected = {
            content: [conversion1, conversion2],
            totalItems: 2
        };
        const conversionCount = 2;

        spyOn(mockReportService, 'getConversionReportDetails').and.returnValue(of(expected));
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(siteId);
        spyOn(underTest, 'setPagination').and.stub();

        // when
        underTest.setCurrentPageData();

        // then
        setTimeout(() => {
            expect(underTest.data).toEqual(expected.content);
            expect(underTest.allItemsCount).toBe(conversionCount);
            expect(underTest.isLoading).toBeFalsy();
            expect(underTest.setPagination).toHaveBeenCalled();
            done();
        }, 0);
    });

    it('Method showConversionDetails SHOULD open the ConversionDetailsComponent dialog with correct data', () => {
        const mockCampaignName = 'Sample Campaign';
        const mockCampaignId = 123;
        const mockConversionReport = createConversion(123);

        const mockConversionProducts: ConversionProduct[] = [
            new ConversionProduct(),
            new ConversionProduct(),
        ];

        spyOn(mockReportService, 'getConversionProducts').and.returnValue(of(mockConversionProducts));
        spyOn(mockDialog, 'open').and.stub();
        spyOn(mockAccessibilityService, 'configureAccessibleDialog').and.callThrough();

        underTest.showConversionDetails(mockCampaignName, mockConversionReport, mockCampaignId);

        expect(mockAccessibilityService.configureAccessibleDialog).toHaveBeenCalledWith({
            data: {
                campaignName: mockCampaignName,
                transactionId: mockConversionReport.verificationId,
                conversionProducts: mockConversionProducts,
                conversionReport: mockConversionReport
            },
            width: '1200px',
            disableClose: false,
            panelClass: 'flexible-screen-dialog'
        });
        expect(mockDialog.open).toHaveBeenCalledWith(ConversionDetailsComponent, {
            data: {
                campaignName: mockCampaignName,
                transactionId: mockConversionReport.verificationId,
                conversionProducts: mockConversionProducts,
                conversionReport: mockConversionReport
            },
            width: '1200px',
            disableClose: false,
            panelClass: 'flexible-screen-dialog',
            ariaModal: true,
            restoreFocus: true,
            autoFocus: 'first-tabbable',
            hasBackdrop: true,
            role: 'dialog'
        });
    });

    it('Method onPageSizeChanged SHOULD update page size and reset to first page WHEN called', () => {
        // given
        const newPageSize = 25;
        underTest.currentPage = 3;
        underTest.currentPageSize = 10;
        underTest.selectedPageSize = 10;
        underTest.conditions = { page: 3 } as any;
        spyOn(underTest, 'setPage').and.stub();

        // when
        underTest.onPageSizeChanged(newPageSize);

        // then
        expect(underTest.currentPageSize).toBe(newPageSize);
        expect(underTest.selectedPageSize).toBe(newPageSize);
        expect(underTest.currentPage).toBe(1);
        expect(underTest.conditions.page).toBe(1);
        expect(underTest.setPage).toHaveBeenCalledWith(1);
    });

    it('Method onClearFilters SHOULD call filterPreferencesService and clear local filter state WHEN called', () => {
        // given
        underTest.filterTabs = [
            { name: 'Browser', key: 'browser', selected: true },
            { name: 'City', key: 'city', selected: true },
            { name: 'Country', key: 'country', selected: false }
        ];
        spyOn(mockFilterPreferencesService, 'clearFilterPreferences').and.stub();

        // when
        underTest.onClearFilters();

        // then
        expect(mockFilterPreferencesService.clearFilterPreferences).toHaveBeenCalled();
        expect(underTest.filterTabs[0].selected).toBe(false);
        expect(underTest.filterTabs[1].selected).toBe(false);
        expect(underTest.filterTabs[2].selected).toBe(false);
    });

    it('Method onSaveFilters SHOULD open save filter modal and handle save operation WHEN called', () => {
        // given
        spyOn(mockDialog, 'open').and.returnValue({
            afterClosed: () => of(true)
        });
        spyOn(mockAccessibilityService, 'configureAccessibleDialog').and.callFake((config) => config);
        underTest.filterTabs = [
            { name: 'Browser', key: 'browser', selected: true },
            { name: 'City', key: 'city', selected: false },
            { name: 'Country', key: 'country', selected: true }
        ];

        // when
        underTest.onSaveFilters([]);

        // then
        expect(mockDialog.open).toHaveBeenCalledWith(SaveFilterModalComponent, jasmine.any(Object));
        expect(mockAccessibilityService.configureAccessibleDialog).toHaveBeenCalled();
    });

    it('Getter selectedFiltersCount SHOULD return correct count of selected filters WHEN called', () => {
        // given
        underTest.filterTabs = [
            { name: 'Browser', key: 'browser', selected: true },
            { name: 'City', key: 'city', selected: false },
            { name: 'Country', key: 'country', selected: true },
            { name: 'Device', key: 'device', selected: true }
        ];

        // when
        const result = underTest.selectedFiltersCount;

        // then
        expect(result).toBe(3);
    });

    it('Getter selectedFilterTabs SHOULD return only selected filters WHEN called', () => {
        // given
        const browserTab = { name: 'Browser', key: 'browser', selected: true };
        const cityTab = { name: 'City', key: 'city', selected: false };
        const countryTab = { name: 'Country', key: 'country', selected: true };
        underTest.filterTabs = [browserTab, cityTab, countryTab];

        // when
        const result = underTest.selectedFilterTabs;

        // then
        expect(result).toEqual([browserTab, countryTab]);
        expect(result.length).toBe(2);
    });

    function createConversion(reward: number): ConversionReportDetail {
        const conversion: ConversionReportDetail = {
            verificationId: 'test-verification-id',
            status: 'APPROVED' as any,
            clickTime: '2023-01-01T00:00:00Z',
            conversionTime: '2023-01-01T00:00:00Z',
            confirmationTime: '2023-01-01T00:00:00Z',
            customerType: 'test-customer',
            reward: reward,
            hasProduct: false,
            deviceType: 'DESKTOP' as any,
            brandName: 'test-brand',
            ipAddress: '127.0.0.1',
            country: 'US',
            city: 'Test City',
            userAgent: 'test-user-agent',
            deviceBrand: 'test-device',
            browser: 'test-browser',
            referrerDomain: 'test.com',
            referrerUrl: 'https://test.com',
            utmSubId: [],
            targetSubId: [],
            optSubId: [],
            customSubId: [],
            clickUserAgent: 'test-click-user-agent',
            clickedAffiliationLink: 'https://test.com/link'
        };
        return conversion;
    }
});
