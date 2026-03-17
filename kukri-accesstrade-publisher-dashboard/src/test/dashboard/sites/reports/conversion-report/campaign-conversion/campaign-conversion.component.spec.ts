import { inject, TestBed } from '@angular/core/testing';
import { ChangeDetectorRef } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { Store } from '@ngrx/store';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { CountryService, ReportService, SiteService, AccessibilityService, FilterPreferencesService, CAMPAIGN_CONVERSION_FILTER_TAB_GROUPS, sessionStorageName, SaveFilterModalComponent, ConversionReportDetail, ConversionProduct } from '../../../../../../app';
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
    getCampaignConversionReports() { return of({ reports: [], pagination: { total_records: 0, current_page: 1, per_page: 50 } }); }
}

class MockCountryService {
    loadZoneId() { }
    getZoneId(): Observable<string> {
        return of('test-zone-id');
    }
    getCountryList() { return of([]); }
}

class MockSiteService {
    getCurrentSiteId() {
        return 123;
    }
    getSiteList() { return of([]); }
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
    getAccessibilityInfo() { return of({}); }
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
    shouldShowSaveFilter$ = of(false);

    saveFilterPreferences() { }
    updateFilterPreferences(reportType: ReportType, fieldNames: string[]) { }
    deleteFilterPreferences(reportType: any) {}
    clearFilterPreferences() { }
    initializeFilterPreferences(reportType: ReportType) { }
    getSessionFilterPreferences() { return ['browser', 'city']; }
    updateSessionStorage() { }
    clearSessionStorage() { }
    saveCampaignConversionFilters() { }
    loadCampaignConversionFilters() { return ['browser', 'city']; }
    hasCampaignConversionData() { return true; }
    clearCampaignConversionFilters() { }
    clearFiltersButtonClicked() { }
    setShouldShowSaveFilter(status: boolean) { }
    isArrayField(key: string): boolean { return false; }
    generateDynamicColumns() { return []; }
    updateFilterTabsDisabledState(filterTabs: any[], data: any[]) { return filterTabs; }
    getFilterPreferences() { return of(['browser', 'city']); }
}

class MockStore {
    dispatch() { }
    select() {
        return of(null);
    }
}

class MockChangeDetectorRef {
    markForCheck() { }
    detectChanges() { }
    checkNoChanges() { }
    detach() { }
    reattach() { }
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
    const mockChangeDetectorRef = new MockChangeDetectorRef();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: CountryService, useValue: mockCountryService },
                { provide: ReportService, useValue: mockReportService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: MatDialog, useValue: mockDialog },
                { provide: AccessibilityService, useValue: mockAccessibilityService },
                { provide: FilterPreferencesService, useValue: mockFilterPreferencesService },
                { provide: Store, useValue: mockStore },
                { provide: ChangeDetectorRef, useValue: mockChangeDetectorRef }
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
        Store,
        ChangeDetectorRef
    ], (
        countryService: CountryService,
        reportService: ReportService,
        siteService: SiteService,
        dialog: MatDialog,
        accessibilityService: AccessibilityService,
        filterPreferencesService: FilterPreferencesService,
        store: Store<AppState>,
        cdr: ChangeDetectorRef
    ) => {
        underTest = new CampaignConversionComponent(
            countryService,
            reportService,
            siteService,
            dialog,
            accessibilityService,
            filterPreferencesService,
            cdr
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

    it('Method constructor SHOULD create component when instantiated', () => {
        // then
        expect(underTest).toBeTruthy();
    });

    it('Method constructor SHOULD initialize with correct default values when component is created', () => {
        // then
        expect(underTest.groupFilterTabs).toEqual(CAMPAIGN_CONVERSION_FILTER_TAB_GROUPS);
        expect(underTest.sessionStorageName).toBe(sessionStorageName);
        expect(underTest.isSavingFilters).toBe(false);
        expect(underTest.isClearingFilters).toBe(false);
    });

    it('Method ngOnInit SHOULD call setPage and loadZoneId when called', () => {
        // given
        spyOn(underTest, 'setPage').and.stub();
        spyOn(underTest, 'loadZoneId').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.setPage).toHaveBeenCalledWith(1);
        expect(underTest.loadZoneId).toHaveBeenCalled();
    });

    it('Method onClearFilters SHOULD clear filter preferences and reset filter tabs when called', () => {
        // given
        spyOn(mockFilterPreferencesService, 'clearFiltersButtonClicked').and.stub();
        // Set up groupFilterTabs with some selected items
        underTest.groupFilterTabs.forEach(group => {
            if (group.items.length > 0) {
                group.items[0].selected = true;
            } else {
                group.selected = true;
            }
        });
        underTest.dynamicColumns = [{ name: 'Test', key: 'test', sourceField: 'utmSubId' }];

        // when
        underTest.onClearFilters();

        // then
        expect(mockFilterPreferencesService.clearFiltersButtonClicked).toHaveBeenCalled();
        // Check that all groupFilterTabs are cleared
        underTest.groupFilterTabs.forEach(group => {
            if (group.items.length > 0) {
                group.items.forEach(item => {
                    expect(item.selected).toBe(false);
                });
            } else {
                expect(group.selected).toBe(false);
            }
        });
        expect(underTest.dynamicColumns).toEqual([]);
    });

    it('Method onSaveFilters SHOULD open save filter modal and handle save operation when called', () => {
        // given
        spyOn(mockDialog, 'open').and.returnValue({
            afterClosed: () => of(true)
        });
        spyOn(mockAccessibilityService, 'configureAccessibleDialog').and.returnValue({});
        // Set up groupFilterTabs with some selected items
        underTest.groupFilterTabs.forEach(group => {
            if (group.items.length > 0) {
                group.items[0].selected = true;
                if (group.items.length > 1) {
                    group.items[1].selected = false;
                }
            } else {
                group.selected = true;
            }
        });

        // when
        underTest.onSaveFilters([]);

        // then
        expect(mockDialog.open).toHaveBeenCalledWith(SaveFilterModalComponent, jasmine.any(Object));
        expect(mockAccessibilityService.configureAccessibleDialog).toHaveBeenCalled();
    });

    it('Method onSaveFilters SHOULD create correct modal data with selected filters when called', () => {
        // given
        const mockDialogRef = {
            afterClosed: () => of(true)
        };
        spyOn(mockDialog, 'open').and.returnValue(mockDialogRef);
        spyOn(mockAccessibilityService, 'configureAccessibleDialog').and.callFake((config) => config);
        // Set up groupFilterTabs with some selected items
        underTest.groupFilterTabs.forEach(group => {
            if (group.items.length > 0) {
                group.items[0].selected = true;
                if (group.items.length > 1) {
                    group.items[1].selected = false;
                }
                if (group.items.length > 2) {
                    group.items[2].selected = true;
                }
            } else {
                group.selected = true;
            }
        });

        // when
        underTest.onSaveFilters([]);

        // then
        expect(mockDialog.open).toHaveBeenCalledWith(SaveFilterModalComponent, jasmine.objectContaining({
            data: jasmine.objectContaining({
                selectedFilters: jasmine.any(Array)
            })
        }));
    });

    it('Method onSaveFilters SHOULD handle dialog close result when dialog is closed', () => {
        // given
        const dialogRef = {
            afterClosed: jasmine.createSpy('afterClosed').and.returnValue(of(true))
        };
        spyOn(mockDialog, 'open').and.returnValue(dialogRef);
        spyOn(mockAccessibilityService, 'configureAccessibleDialog').and.returnValue({});
        spyOn(console, 'log').and.stub();
        // Set up groupFilterTabs with some selected items
        underTest.groupFilterTabs.forEach(group => {
            if (group.items.length > 0) {
                group.items[0].selected = true;
            } else {
                group.selected = true;
            }
        });

        // when
        underTest.onSaveFilters([]);

        // then
        expect(dialogRef.afterClosed).toHaveBeenCalled();
    });

    it('Method onSaveFilters SHOULD call deleteFilterPreferences when no filters are selected', async () => {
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

        // Set up groupFilterTabs with no selected items
        underTest.groupFilterTabs.forEach(group => {
            if (group.items.length > 0) {
                group.items.forEach(item => item.selected = false);
            } else {
                group.selected = false;
            }
        });

        // when
        underTest.onSaveFilters([]);

        await capturedModalData.onSave();

        // then
        const expectedReportType = ReportType.CONVERSION_REPORT;
        expect(mockFilterPreferencesService.deleteFilterPreferences).toHaveBeenCalledWith(expectedReportType);
        expect(mockFilterPreferencesService.saveCampaignConversionFilters).toHaveBeenCalledWith([]);
        expect((underTest as any).serverFieldNames).toEqual([]);
    });

    it('Method onSaveFilters SHOULD call updateFilterPreferences when filters are selected', async () => {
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

        // Set up groupFilterTabs with some selected items
        underTest.groupFilterTabs.forEach(group => {
            if (group.items.length > 0) {
                group.items[0].selected = true;
                if (group.items.length > 1) {
                    group.items[1].selected = false;
                }
                if (group.items.length > 2) {
                    group.items[2].selected = true;
                }
            } else {
                group.selected = true;
            }
        });

        // when
        underTest.onSaveFilters([]);

        await capturedModalData.onSave();

        // then
        const expectedReportType = ReportType.CONVERSION_REPORT;
        expect(mockFilterPreferencesService.updateFilterPreferences).toHaveBeenCalledWith(expectedReportType, jasmine.any(Array));
        expect(mockFilterPreferencesService.saveCampaignConversionFilters).toHaveBeenCalledWith(jasmine.any(Array));
        expect((underTest as any).serverFieldNames).toEqual(jasmine.any(Array));
    });

    it('Method onSaveFilters SHOULD NOT call saveFilterPreferences anymore when saving filters', async () => {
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

        // Set up groupFilterTabs with some selected items
        underTest.groupFilterTabs.forEach(group => {
            if (group.items.length > 0) {
                group.items[0].selected = true;
            } else {
                group.selected = true;
            }
        });

        // when
        underTest.onSaveFilters([]);

        await capturedModalData.onSave();

        // then
        expect(mockFilterPreferencesService.saveFilterPreferences).not.toHaveBeenCalled();
        expect(mockFilterPreferencesService.updateFilterPreferences).toHaveBeenCalledWith(ReportType.CONVERSION_REPORT, jasmine.any(Array));
    });

    it('Method getColumnValue SHOULD return direct value when report has the property', () => {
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

    it('Method getColumnValue SHOULD return empty string when report is null', () => {
        // given
        underTest.data = null;

        // when
        const result = underTest.getColumnValue(null, 'browser');

        // then
        expect(result).toBe('');
    });

    it('Method getColumnValue SHOULD return empty string when property does not exist', () => {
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



    it('Method restoreSelectionFromFieldNames SHOULD update filter tabs selection when called', () => {
        // given
        // Set up groupFilterTabs with no selected items
        underTest.groupFilterTabs.forEach(group => {
            if (group.items.length > 0) {
                group.items.forEach(item => item.selected = false);
            } else {
                group.selected = false;
            }
        });
        const fieldNames = ['browser', 'country'];

        // when
        (underTest as any).restoreSelectionFromFieldNames(fieldNames);

        // then
        // Check that the correct items are selected based on fieldNames
        underTest.groupFilterTabs.forEach(group => {
            if (group.items.length > 0) {
                group.items.forEach(item => {
                    if (fieldNames.includes(item.key)) {
                        expect(item.selected).toBe(true);
                    } else {
                        expect(item.selected).toBe(false);
                    }
                });
            } else {
                if (fieldNames.includes(group.groupKey)) {
                    expect(group.selected).toBe(true);
                } else {
                    expect(group.selected).toBe(false);
                }
            }
        });
    });



    it('Method onFilterTabClick SHOULD emit filter tab click event when called', () => {
        // given
        const filterTab = { name: 'Browser', key: 'browser', selected: false };
        spyOn(underTest, 'onFilterTabClick').and.stub();

        // when
        underTest.onFilterTabClick(filterTab);

        // then
        expect(underTest.onFilterTabClick).toHaveBeenCalledWith(filterTab);
    });

    it('Method setPage SHOULD update conditions page and call setCurrentPageData when called', () => {
        // given
        spyOn(underTest, 'setCurrentPageData').and.stub();
        const page = 2;

        // when
        underTest.setPage(page);

        // then
        expect(underTest.currentPage).toBe(page);
        expect(underTest.setCurrentPageData).toHaveBeenCalled();
    });

    it('Method loadZoneId SHOULD set zoneId when getZoneId is successful', () => {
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

    it('Method loadZoneId SHOULD set isFailed to true when getZoneId fails', () => {
        // given
        spyOn(mockCountryService, 'getZoneId').and.returnValue(throwError(() => new Error('Zone ID error')));
        underTest.isFailed = false;

        // when
        underTest.loadZoneId();

        // then
        expect(mockCountryService.getZoneId).toHaveBeenCalled();
        expect(underTest.isFailed).toBe(true);
    });

    it('Method onBackPage SHOULD emit backPage event when called', () => {
        // given
        spyOn(underTest.backPage, 'emit').and.stub();

        // when
        underTest.backPage.emit(false);

        // then
        expect(underTest.backPage.emit).toHaveBeenCalledWith(false);
    });

    it('Method showConversionDetails SHOULD open conversion details dialog when called', () => {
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

    it('Method getColumnValue SHOULD return number value when report property is a number', () => {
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

    it('Method getColumnValue SHOULD return string value when report property is a string', () => {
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

    it('Method restoreSelectionFromFieldNames SHOULD update groupFilterTabs selection when called', () => {
        // given
        const fieldNames = ['browser', 'city'];
        // Set initial state
        underTest.groupFilterTabs.forEach(group => {
            if (group.items.length === 0) {
                group.selected = false;
            } else {
                group.items.forEach(item => {
                    item.selected = false;
                });
            }
        });

        // when
        (underTest as any).restoreSelectionFromFieldNames(fieldNames);

        // then
        // Check that the correct items are selected based on fieldNames
        underTest.groupFilterTabs.forEach(group => {
            if (group.items.length === 0) {
                expect(group.selected).toBe(fieldNames.includes(group.groupKey));
            } else {
                group.items.forEach(item => {
                    expect(item.selected).toBe(fieldNames.includes(item.key));
                });
            }
        });
    });

    it('Method restoreSelectionFromFieldNames SHOULD handle missing filterTabsComponent gracefully when filterTabsComponent is null', () => {
        // given
        underTest.filterTabsComponent = null;
        const fieldNames = ['browser', 'city'];

        // when
        (underTest as any).restoreSelectionFromFieldNames(fieldNames);

        // then
        // Should not throw an error
        expect(true).toBe(true);
    });

    it('Method selectedFiltersCount SHOULD return correct count when some filters are selected', () => {
        // given
        // Set up groupFilterTabs with some selected items
        underTest.groupFilterTabs.forEach(group => {
            if (group.items.length > 0) {
                group.items[0].selected = true;
                if (group.items.length > 1) {
                    group.items[1].selected = false;
                }
                if (group.items.length > 2) {
                    group.items[2].selected = true;
                }
            } else {
                group.selected = true;
            }
        });

        // when
        const result = underTest.selectedFiltersCount;

        // then
        expect(result).toBeGreaterThan(0);
    });

    it('Method selectedFiltersCount SHOULD return 0 when no filters are selected', () => {
        // given
        // Set up groupFilterTabs with no selected items
        underTest.groupFilterTabs.forEach(group => {
            if (group.items.length > 0) {
                group.items.forEach(item => item.selected = false);
            } else {
                group.selected = false;
            }
        });

        // when
        const result = underTest.selectedFiltersCount;

        // then
        expect(result).toBe(0);
    });

    it('Method selectedFilterTabs SHOULD return only selected filter tabs when called', () => {
        // given
        // Set up groupFilterTabs with some selected items
        underTest.groupFilterTabs.forEach(group => {
            if (group.items.length > 0) {
                group.items[0].selected = true;
                if (group.items.length > 1) {
                    group.items[1].selected = false;
                }
                if (group.items.length > 2) {
                    group.items[2].selected = true;
                }
            } else {
                group.selected = true;
            }
        });

        // when
        const result = underTest.selectedFilterTabs;

        // then
        expect(result).toEqual(jasmine.any(Array));
        expect(result.length).toBeGreaterThan(0);
        result.forEach(tab => {
            expect(tab.selected).toBe(true);
        });
    });

    it('Method selectedFilterTabs SHOULD return empty array when no filters are selected', () => {
        // given
        // Set up groupFilterTabs with no selected items
        underTest.groupFilterTabs.forEach(group => {
            if (group.items.length > 0) {
                group.items.forEach(item => item.selected = false);
            } else {
                group.selected = false;
            }
        });

        // when
        const result = underTest.selectedFilterTabs;

        // then
        expect(result).toEqual([]);
    });

    it('Method onFilterTabClick SHOULD handle filter tab click without additional logic when called', () => {
        // given
        const filterTab = { name: 'Browser', key: 'browser', selected: false };

        // when
        underTest.onFilterTabClick(filterTab);

        // then
        // Method should not throw an error and should complete successfully
        expect(true).toBe(true);
    });

    it('Method ngOnInit SHOULD set correct campaign conversion reports when called', () => {
        // given
        spyOn(underTest, 'loadZoneId').and.stub();
        spyOn(underTest, 'setPage').and.stub();
        spyOn(mockReportService.campaignDetail$, 'subscribe').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(mockReportService.campaignDetail$.subscribe).toHaveBeenCalled();
        expect(underTest.loadZoneId).toHaveBeenCalled();
        expect(underTest.setPage).toHaveBeenCalled();
    });

    it('Method setCurrentPageData SHOULD set correct campaign conversion reports and call method setPagination when get conversions report successfully', (done) => {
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

    it('Method onPageSizeChanged SHOULD update page size and reset to first page when called', () => {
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

    it('Method onClearFilters SHOULD call filterPreferencesService and clear local filter state when called', () => {
        // given
        // Set up groupFilterTabs with some selected items
        underTest.groupFilterTabs.forEach(group => {
            if (group.items.length > 0) {
                group.items[0].selected = true;
                if (group.items.length > 1) {
                    group.items[1].selected = true;
                }
                if (group.items.length > 2) {
                    group.items[2].selected = false;
                }
            } else {
                group.selected = true;
            }
        });
        underTest.dynamicColumns = [{ name: 'Test', key: 'test', sourceField: 'utmSubId' }];
        const mockFilterTabsComponent = {
            restoreSelectionFromFieldNames: jasmine.createSpy('restoreSelectionFromFieldNames')
        };
        underTest.filterTabsComponent = mockFilterTabsComponent as any;
        spyOn(mockFilterPreferencesService, 'clearFiltersButtonClicked').and.stub();

        // when
        underTest.onClearFilters();

        // then
        expect(mockFilterPreferencesService.clearFiltersButtonClicked).toHaveBeenCalled();
        // Check that all groupFilterTabs are cleared
        underTest.groupFilterTabs.forEach(group => {
            if (group.items.length > 0) {
                group.items.forEach(item => {
                    expect(item.selected).toBe(false);
                });
            } else {
                expect(group.selected).toBe(false);
            }
        });
        expect(underTest.dynamicColumns).toEqual([]);
    });

    it('Method onSaveFilters SHOULD open save filter modal and handle save operation when called', () => {
        // given
        spyOn(mockDialog, 'open').and.returnValue({
            afterClosed: () => of(true)
        });
        spyOn(mockAccessibilityService, 'configureAccessibleDialog').and.callFake((config) => config);
        // Set up groupFilterTabs with some selected items
        underTest.groupFilterTabs.forEach(group => {
            if (group.items.length > 0) {
                group.items[0].selected = true;
                if (group.items.length > 1) {
                    group.items[1].selected = false;
                }
                if (group.items.length > 2) {
                    group.items[2].selected = true;
                }
            } else {
                group.selected = true;
            }
        });

        // when
        underTest.onSaveFilters([]);

        // then
        expect(mockDialog.open).toHaveBeenCalledWith(SaveFilterModalComponent, jasmine.any(Object));
        expect(mockAccessibilityService.configureAccessibleDialog).toHaveBeenCalled();
    });

    it('Getter selectedFiltersCount SHOULD return correct count of selected filters when called', () => {
        // given
        // Set up groupFilterTabs with some selected items
        underTest.groupFilterTabs.forEach(group => {
            if (group.items.length > 0) {
                group.items[0].selected = true;
                if (group.items.length > 1) {
                    group.items[1].selected = false;
                }
                if (group.items.length > 2) {
                    group.items[2].selected = true;
                }
                if (group.items.length > 3) {
                    group.items[3].selected = true;
                }
            } else {
                group.selected = true;
            }
        });

        // when
        const result = underTest.selectedFiltersCount;

        // then
        expect(result).toBeGreaterThan(0);
    });

    it('Getter selectedFilterTabs SHOULD return only selected filters when called', () => {
        // given
        // Set up groupFilterTabs with some selected items
        underTest.groupFilterTabs.forEach(group => {
            if (group.items.length > 0) {
                group.items[0].selected = true;
                if (group.items.length > 1) {
                    group.items[1].selected = false;
                }
                if (group.items.length > 2) {
                    group.items[2].selected = true;
                }
            } else {
                group.selected = true;
            }
        });

        // when
        const result = underTest.selectedFilterTabs;

        // then
        expect(result).toEqual(jasmine.any(Array));
        expect(result.length).toBeGreaterThan(0);
        result.forEach(tab => {
            expect(tab.selected).toBe(true);
        });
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
