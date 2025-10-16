import { ComponentFixture, TestBed, inject } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { of, throwError } from 'rxjs';
import { ElementRef } from '@angular/core';

import { CampaignConversionComponent } from '../../../../../../app/dashboard/sites/reports/conversion-report/campaign-conversion/campaign-conversion.component';
import { ConversionDetailsComponent } from '../../../../../../app/dashboard/sites/reports/conversion-report/conversion-details/conversion-details.component';
import {
    ConversionReportConditions,
    CountryService,
    ReportService,
    SiteService,
    AccessibilityService,
    FilterPreferencesService,
    CampaignDetails,
    ConversionProduct,
    ConversionReportDetail,
    CAMPAIGN_CONVERSION_FILTER_TABS,
    sessionStorageName
} from '../../../../../../app/shared';
import { ReportType } from '../../../../../../app/shared/constants/reports/common-report';
import { FilterTab } from '../../../../../../app/shared/components/filter-tabs/filter-tabs.component';
import { SaveFilterModalComponent } from '../../../../../../app/shared/components/save-filter-modal/save-filter-modal.component';

describe('CampaignConversionComponent', () => {
    let component: CampaignConversionComponent;
    let fixture: ComponentFixture<CampaignConversionComponent>;
    let mockCountryService: jasmine.SpyObj<CountryService>;
    let mockReportService: jasmine.SpyObj<ReportService>;
    let mockSiteService: jasmine.SpyObj<SiteService>;
    let mockDialog: jasmine.SpyObj<MatDialog>;
    let mockAccessibilityService: jasmine.SpyObj<AccessibilityService>;
    let mockFilterPreferencesService: jasmine.SpyObj<FilterPreferencesService>;

    const mockConversionReportConditions: ConversionReportConditions = {
        fromDate: '2023-01-01',
        toDate: '2023-01-31',
        siteId: 123,
        page: 1,
        limit: 10
    };

    const mockConversionReportDetails = {
        content: [
            {
                verificationId: 'TXN001',
                status: 'APPROVED',
                clickTime: '2023-01-01T10:00:00Z',
                conversionTime: '2023-01-01T10:30:00Z',
                confirmationTime: '2023-01-01T11:00:00Z',
                customerType: 'INDIVIDUAL',
                reward: 100.50,
                hasProduct: true,
                deviceType: 'DESKTOP',
                brandName: 'Test Brand',
                ipAddress: '192.168.1.1',
                country: 'Japan',
                city: 'Tokyo',
                userAgent: 'Mozilla/5.0',
                deviceBrand: 'Apple',
                browser: 'Chrome',
                referrerDomain: 'example.com',
                referrerUrl: 'https://example.com',
                utmSubId: [{ name: 'utm_source', value: 'google' }],
                targetSubId: [],
                optSubId: [],
                customSubId: [],
                clickUserAgent: 'Mozilla/5.0',
                clickedAffiliationLink: 'https://affiliate.link'
            } as ConversionReportDetail
        ],
        totalItems: 1
    };

    const mockCampaignDetails: CampaignDetails = {
        campaignId: 456,
        customerType: 'INDIVIDUAL',
        campaignName: 'Test Campaign'
    };

    beforeEach(async () => {
        const countryServiceSpy = jasmine.createSpyObj('CountryService', ['getZoneId']);
        const reportServiceSpy = jasmine.createSpyObj('ReportService', [
            'getConversionReportDetails',
            'getConversionProducts',
            'campaignDetail$'
        ]);
        const siteServiceSpy = jasmine.createSpyObj('SiteService', ['getCurrentSiteId']);
        const dialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
        const accessibilityServiceSpy = jasmine.createSpyObj('AccessibilityService', ['configureAccessibleDialog']);
        const filterPreferencesServiceSpy = jasmine.createSpyObj('FilterPreferencesService', [
            'isArrayField',
            'generateDynamicColumns',
            'updateFilterTabsDisabledState',
            'clearFilterPreferences',
            'saveCampaignConversionFilters',
            'deleteFilterPreferences',
            'updateFilterPreferences',
            'initializeFilterPreferences',
            'filterPreferences$',
            'isUpdating$',
            'isDeleting$',
            'isClearing$'
        ]);

        await TestBed.configureTestingModule({
            declarations: [CampaignConversionComponent],
            providers: [
                { provide: CountryService, useValue: countryServiceSpy },
                { provide: ReportService, useValue: reportServiceSpy },
                { provide: SiteService, useValue: siteServiceSpy },
                { provide: MatDialog, useValue: dialogSpy },
                { provide: AccessibilityService, useValue: accessibilityServiceSpy },
                { provide: FilterPreferencesService, useValue: filterPreferencesServiceSpy }
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(CampaignConversionComponent);
        component = fixture.componentInstance;
        
        mockCountryService = TestBed.inject(CountryService) as jasmine.SpyObj<CountryService>;
        mockReportService = TestBed.inject(ReportService) as jasmine.SpyObj<ReportService>;
        mockSiteService = TestBed.inject(SiteService) as jasmine.SpyObj<SiteService>;
        mockDialog = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
        mockAccessibilityService = TestBed.inject(AccessibilityService) as jasmine.SpyObj<AccessibilityService>;
        mockFilterPreferencesService = TestBed.inject(FilterPreferencesService) as jasmine.SpyObj<FilterPreferencesService>;

        // Setup default mock returns
        mockCountryService.getZoneId.and.returnValue(of('Asia/Tokyo'));
        mockSiteService.getCurrentSiteId.and.returnValue(123);
        mockReportService.campaignDetail$ = of(mockCampaignDetails);
        mockFilterPreferencesService.filterPreferences$ = of([]);
        mockFilterPreferencesService.isUpdating$ = of(false);
        mockFilterPreferencesService.isDeleting$ = of(false);
        mockFilterPreferencesService.isClearing$ = of(false);
        mockFilterPreferencesService.isArrayField.and.returnValue(false);
        mockFilterPreferencesService.generateDynamicColumns.and.returnValue([]);
        mockFilterPreferencesService.updateFilterTabsDisabledState.and.returnValue(CAMPAIGN_CONVERSION_FILTER_TABS);

        component.conditions = mockConversionReportConditions;
        component.campaignId = 456;
        component.customerType = 'INDIVIDUAL';
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should initialize with default values', () => {
        expect(component.conditions).toEqual(mockConversionReportConditions);
        expect(component.campaignId).toBe(456);
        expect(component.customerType).toBe('INDIVIDUAL');
        expect(component.isLoading).toBeFalsy();
        expect(component.isLoadingPopup).toBeFalsy();
        expect(component.isFailed).toBeFalsy();
        expect(component.filterTabs).toEqual(CAMPAIGN_CONVERSION_FILTER_TABS);
        expect(component.isSavingFilters).toBeFalsy();
        expect(component.isClearingFilters).toBeFalsy();
        expect(component.dynamicColumns).toEqual([]);
    });

    it('should load filter preferences and zone ID on ngOnInit', () => {
        spyOn(component, 'loadFilterPreferences' as any);
        spyOn(component, 'loadZoneId');
        spyOn(component, 'setPage');

        component.ngOnInit();

        expect(component['loadFilterPreferences']).toHaveBeenCalled();
        expect(component.loadZoneId).toHaveBeenCalled();
        expect(component.setPage).toHaveBeenCalledWith(1);
    });

    it('should set campaign name from campaign details on ngOnInit', () => {
        component.ngOnInit();

        expect(component.campaignName).toBe('Test Campaign');
    });

    it('should load zone ID successfully', () => {
        component.loadZoneId();

        expect(mockCountryService.getZoneId).toHaveBeenCalled();
        expect(component.zoneId).toBe('Asia/Tokyo');
        expect(component.isFailed).toBeFalsy();
    });

    it('should handle zone ID loading error', () => {
        mockCountryService.getZoneId.and.returnValue(throwError(() => new Error('Zone ID error')));

        component.loadZoneId();

        expect(component.isFailed).toBeTruthy();
    });

    it('should set current page data successfully', () => {
        mockReportService.getConversionReportDetails.and.returnValue(of(mockConversionReportDetails));
        spyOn(component, 'updateFilterTabsDisabledState');
        spyOn(component, 'generateDynamicColumns');
        spyOn(component, 'setPagination');

        component.setCurrentPageData();

        expect(component.isLoading).toBeFalsy();
        expect(component.data).toEqual(mockConversionReportDetails.content);
        expect(component.allItemsCount).toBe(mockConversionReportDetails.totalItems);
        expect(component.updateFilterTabsDisabledState).toHaveBeenCalled();
        expect(component.generateDynamicColumns).toHaveBeenCalled();
        expect(component.setPagination).toHaveBeenCalled();
    });

    it('should handle setCurrentPageData error', () => {
        mockReportService.getConversionReportDetails.and.returnValue(throwError(() => new Error('API Error')));

        component.setCurrentPageData();

        expect(component.isFailed).toBeTruthy();
        expect(component.isLoading).toBeFalsy();
    });

    it('should handle page change', () => {
        spyOn(component, 'setPage');
        const newPage = 3;

        component.pageChanged(newPage);

        expect(component.conditions.page).toBe(newPage);
        expect(component.setPage).toHaveBeenCalledWith(newPage);
    });

    it('should handle page size change', () => {
        spyOn(component, 'setPage');
        const newPageSize = 25;

        component.onPageSizeChanged(newPageSize);

        expect(component.currentPageSize).toBe(newPageSize);
        expect(component.selectedPageSize).toBe(newPageSize);
        expect(component.currentPage).toBe(1);
        expect(component.conditions.page).toBe(1);
        expect(component.setPage).toHaveBeenCalledWith(1);
    });

    it('should emit back page event', () => {
        spyOn(component.backPage, 'emit');

        component.back();

        expect(component.backPage.emit).toHaveBeenCalledWith(false);
    });

    it('should return correct selected filters count', () => {
        component.filterTabs = [
            { name: 'Browser', key: 'browser', selected: true },
            { name: 'City', key: 'city', selected: false },
            { name: 'Country', key: 'country', selected: true }
        ] as FilterTab[];

        expect(component.selectedFiltersCount).toBe(2);
    });

    it('should return selected filter tabs', () => {
        component.filterTabs = [
            { name: 'Browser', key: 'browser', selected: true },
            { name: 'City', key: 'city', selected: false },
            { name: 'Country', key: 'country', selected: true }
        ] as FilterTab[];

        const selectedTabs = component.selectedFilterTabs;

        expect(selectedTabs.length).toBe(2);
        expect(selectedTabs[0].key).toBe('browser');
        expect(selectedTabs[1].key).toBe('country');
    });

    it('should check for unsaved changes correctly', () => {
        component.filterTabs = [
            { name: 'Browser', key: 'browser', selected: true },
            { name: 'City', key: 'city', selected: false }
        ] as FilterTab[];
        component['savedFieldNames'] = ['city'];

        expect(component.hasUnsavedChanges).toBeTruthy();
    });

    it('should return false for unsaved changes when no changes exist', () => {
        component.filterTabs = [
            { name: 'Browser', key: 'browser', selected: true },
            { name: 'City', key: 'city', selected: false }
        ] as FilterTab[];
        component['savedFieldNames'] = ['browser'];

        expect(component.hasUnsavedChanges).toBeFalsy();
    });

    it('should show conversion details popup successfully', () => {
        const mockConversionProducts: ConversionProduct[] = [
            {
                id: '1',
                reward: 50.25,
                quantity: 2,
                unitPrice: 25.125,
                categoryId: 'cat1',
                productId: 1
            }
        ];
        const mockConversionReport = mockConversionReportDetails.content[0];
        const mockDialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);

        mockReportService.getConversionProducts.and.returnValue(of(mockConversionProducts));
        mockAccessibilityService.configureAccessibleDialog.and.returnValue({});
        mockDialog.open.and.returnValue(mockDialogRef);
        component.zoneId = 'Asia/Tokyo';

        component.showConversionDetails('Test Campaign', mockConversionReport, 456);

        expect(component.isLoadingPopup).toBeFalsy();
        expect(mockReportService.getConversionProducts).toHaveBeenCalledWith(
            mockConversionReport.verificationId,
            mockConversionReport.status,
            456,
            jasmine.any(Date),
            jasmine.any(Date),
            'Asia/Tokyo'
        );
        expect(mockDialog.open).toHaveBeenCalled();
    });

    it('should handle conversion details popup error', () => {
        const mockConversionReport = mockConversionReportDetails.content[0];

        mockReportService.getConversionProducts.and.returnValue(throwError(() => new Error('Products error')));
        component.zoneId = 'Asia/Tokyo';

        component.showConversionDetails('Test Campaign', mockConversionReport, 456);

        expect(component.isLoadingPopup).toBeFalsy();
    });

    it('should handle filter tab click for array fields', () => {
        const mockFilterTab: FilterTab = { name: 'UTM SubID', key: 'utmSubId', selected: true };
        mockFilterPreferencesService.isArrayField.and.returnValue(true);
        spyOn(component, 'generateDynamicColumns');

        component.onFilterTabClick(mockFilterTab);

        setTimeout(() => {
            expect(component.generateDynamicColumns).toHaveBeenCalled();
        }, 1);
    });

    it('should clear filters correctly', () => {
        component.filterTabs = [
            { name: 'Browser', key: 'browser', selected: true },
            { name: 'City', key: 'city', selected: true }
        ] as FilterTab[];
        component['savedFieldNames'] = ['browser', 'city'];
        component.dynamicColumns = [{ name: 'Test', key: 'test', sourceField: 'utmSubId' }];

        spyOn(component, 'saveFieldNamesToSessionStorage' as any);
        Object.defineProperty(component, 'filterTabsComponent', {
            value: { restoreSelectionFromFieldNames: jasmine.createSpy() },
            writable: true
        });

        component.onClearFilters();

        expect(mockFilterPreferencesService.clearFilterPreferences).toHaveBeenCalled();
        expect(component['saveFieldNamesToSessionStorage']).toHaveBeenCalledWith([]);
        expect(component.filterTabs.every(tab => !tab.selected)).toBeTruthy();
        expect(component['savedFieldNames']).toEqual([]);
        expect(component.dynamicColumns).toEqual([]);
    });

    it('should save filters correctly', () => {
        const selectedTabs: FilterTab[] = [
            { name: 'Browser', key: 'browser', selected: true },
            { name: 'City', key: 'city', selected: true }
        ];
        component.filterTabs = selectedTabs;

        const mockDialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
        mockDialogRef.afterClosed.and.returnValue(of(null));
        mockDialog.open.and.returnValue(mockDialogRef);
        mockAccessibilityService.configureAccessibleDialog.and.returnValue({});

        component.onSaveFilters(selectedTabs);

        expect(mockDialog.open).toHaveBeenCalled();
        expect(mockAccessibilityService.configureAccessibleDialog).toHaveBeenCalled();
    });

    it('should get column value from direct property', () => {
        const mockReport: ConversionReportDetail = {
            browser: 'Chrome',
            city: 'Tokyo'
        } as any;

        const result = component.getColumnValue(mockReport, 'browser');

        expect(result).toBe('Chrome');
    });

    it('should get column value from parameter arrays', () => {
        const mockReport: ConversionReportDetail = {
            utmSubId: [{ name: 'utm_source', value: 'google' }],
            targetSubId: [],
            optSubId: [],
            customSubId: []
        } as any;

        const result = component.getColumnValue(mockReport, 'utm_source');

        expect(result).toBe('google');
    });

    it('should return empty string for non-existent column value', () => {
        const mockReport: ConversionReportDetail = {} as any;

        const result = component.getColumnValue(mockReport, 'nonexistent');

        expect(result).toBe('');
    });

    it('should generate dynamic columns correctly', () => {
        component.data = [
            {
                utmSubId: [{ name: 'utm_source', value: 'google' }],
                targetSubId: [{ name: 'target_id', value: '123' }]
            } as any
        ];
        component.filterTabs = [
            { name: 'UTM SubID', key: 'utmSubId', selected: true },
            { name: 'Browser', key: 'browser', selected: false }
        ] as FilterTab[];

        const mockColumns = [{ name: 'UTM Source', key: 'utm_source', sourceField: 'utmSubId' }];
        mockFilterPreferencesService.isArrayField.and.callFake((key) => key === 'utmSubId');
        mockFilterPreferencesService.generateDynamicColumns.and.returnValue(mockColumns);

        component.generateDynamicColumns();

        expect(component.dynamicColumns).toEqual(mockColumns);
        expect(mockFilterPreferencesService.generateDynamicColumns).toHaveBeenCalled();
    });

    it('should handle empty data in generateDynamicColumns', () => {
        component.data = [];

        component.generateDynamicColumns();

        expect(component.dynamicColumns).toEqual([]);
    });

    it('should update filter tabs disabled state', () => {
        component.filterTabs = CAMPAIGN_CONVERSION_FILTER_TABS;
        component.data = mockConversionReportDetails.content;

        component.updateFilterTabsDisabledState();

        expect(mockFilterPreferencesService.updateFilterTabsDisabledState).toHaveBeenCalledWith(
            component.filterTabs,
            component.data
        );
    });

    it('should save field names to session storage', () => {
        const fieldNames = ['browser', 'city'];
        spyOn(sessionStorage, 'setItem');

        component['saveFieldNamesToSessionStorage'](fieldNames);

        expect(sessionStorage.setItem).toHaveBeenCalledWith(
            sessionStorageName.campaignConversionFilterTabsKey,
            JSON.stringify(fieldNames)
        );
    });

    it('should handle session storage error when saving field names', () => {
        const fieldNames = ['browser', 'city'];
        spyOn(sessionStorage, 'setItem').and.throwError('Storage error');
        spyOn(console, 'warn');

        component['saveFieldNamesToSessionStorage'](fieldNames);

        expect(console.warn).toHaveBeenCalledWith('Failed to save field names to sessionStorage:', jasmine.any(Error));
    });

    it('should load field names from session storage', () => {
        const fieldNames = ['browser', 'city'];
        spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify(fieldNames));

        const result = component['loadFieldNamesFromSessionStorage']();

        expect(result).toEqual(fieldNames);
    });

    it('should return empty array when session storage is empty', () => {
        spyOn(sessionStorage, 'getItem').and.returnValue(null);

        const result = component['loadFieldNamesFromSessionStorage']();

        expect(result).toEqual([]);
    });

    it('should handle invalid JSON in session storage', () => {
        spyOn(sessionStorage, 'getItem').and.returnValue('invalid json');
        spyOn(sessionStorage, 'removeItem');
        spyOn(console, 'warn');

        const result = component['loadFieldNamesFromSessionStorage']();

        expect(result).toEqual([]);
        expect(sessionStorage.removeItem).toHaveBeenCalledWith(sessionStorageName.campaignConversionFilterTabsKey);
        expect(console.warn).toHaveBeenCalledWith('Failed to load field names from sessionStorage:', jasmine.any(Error));
    });

    it('should return empty array for non-array data in session storage', () => {
        spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify('not an array'));

        const result = component['loadFieldNamesFromSessionStorage']();

        expect(result).toEqual([]);
    });

    it('should return empty array for array with non-string elements', () => {
        spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify([1, 'browser', null]));

        const result = component['loadFieldNamesFromSessionStorage']();

        expect(result).toEqual([]);
    });

    it('should check if session storage has data', () => {
        spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify(['browser']));

        const result = component['hasSessionStorageData']();

        expect(result).toBeTruthy();
    });

    it('should return false when session storage is empty', () => {
        spyOn(sessionStorage, 'getItem').and.returnValue(null);

        const result = component['hasSessionStorageData']();

        expect(result).toBeFalsy();
    });

    it('should return false when session storage contains empty array', () => {
        spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify([]));

        const result = component['hasSessionStorageData']();

        expect(result).toBeFalsy();
    });

    it('should handle JSON parse error in hasSessionStorageData', () => {
        spyOn(sessionStorage, 'getItem').and.returnValue('invalid json');

        const result = component['hasSessionStorageData']();

        expect(result).toBeFalsy();
    });

    it('should load filter preferences from session storage first', () => {
        const sessionFieldNames = ['browser', 'city'];
        spyOn(component, 'loadFieldNamesFromSessionStorage' as any).and.returnValue(sessionFieldNames);
        spyOn(component, 'hasSessionStorageData' as any).and.returnValue(true);
        spyOn(component, 'restoreSelectionFromFieldNames' as any);

        component['loadFilterPreferences']();

        expect(component['restoreSelectionFromFieldNames']).toHaveBeenCalledWith(sessionFieldNames);
        expect(component['savedFieldNames']).toEqual(sessionFieldNames);
    });

    it('should initialize filter preferences from API when no session data', () => {
        spyOn(component, 'loadFieldNamesFromSessionStorage' as any).and.returnValue([]);
        spyOn(component, 'hasSessionStorageData' as any).and.returnValue(false);
        spyOn(component, 'restoreSelectionFromFieldNames' as any);

        component['loadFilterPreferences']();

        expect(mockFilterPreferencesService.initializeFilterPreferences).toHaveBeenCalledWith(ReportType.CONVERSION_REPORT);
    });

    it('should restore selection from field names', () => {
        const fieldNames = ['browser', 'city'];
        component.filterTabs = [
            { name: 'Browser', key: 'browser', selected: false },
            { name: 'City', key: 'city', selected: false },
            { name: 'Country', key: 'country', selected: false }
        ] as FilterTab[];

        Object.defineProperty(component, 'filterTabsComponent', {
            value: { restoreSelectionFromFieldNames: jasmine.createSpy() },
            writable: true
        });
        spyOn(component, 'generateDynamicColumns');
        mockFilterPreferencesService.isArrayField.and.returnValue(true);
        component.data = mockConversionReportDetails.content;

        component['restoreSelectionFromFieldNames'](fieldNames);

        expect(component.filterTabs[0].selected).toBeTruthy();
        expect(component.filterTabs[1].selected).toBeTruthy();
        expect(component.filterTabs[2].selected).toBeFalsy();
        expect(component.generateDynamicColumns).toHaveBeenCalled();
    });

    it('should handle null field names in restoreSelectionFromFieldNames', () => {
        spyOn(component, 'generateDynamicColumns');

        component['restoreSelectionFromFieldNames'](null as any);

        expect(component.generateDynamicColumns).not.toHaveBeenCalled();
    });

    it('should scroll to table after view init', (done) => {
        const mockTableElement = {
            nativeElement: {
                getBoundingClientRect: () => ({ top: 100 })
            }
        };
        Object.defineProperty(component, 'tableReport', {
            value: mockTableElement,
            writable: true
        });
        spyOn(window, 'scrollTo');

        component.ngAfterViewInit();

        setTimeout(() => {
            expect(window.scrollTo).toHaveBeenCalledWith({
                top: 300,
                behavior: 'smooth'
            });
            done();
        }, 1100);
    });

    // ========== LEGACY TESTS (from campaign-conversion.spec.ts) ==========
    // These tests use the older inject pattern and different setup approach

    describe('Legacy Test Suite (Original campaign-conversion.spec.ts)', () => {
        let legacyComponent: CampaignConversionComponent;

        // Legacy mock classes
        class MockReportServiceLegacy {
            getConversionReportDetails() {}
            getConversionProducts() {}
            campaignDetail$ = of({});
        }

        class MockCountryServiceLegacy {
            getZoneId() {}
        }

        class MockSiteServiceLegacy {
            getCurrentSiteId(): number { return 0; }
        }

        class MockDialogLegacy {
            open(): any {
                return {
                    afterClosed: () => of(true)
                };
            }
        }

        class MockAccessibilityServiceLegacy {
            configureAccessibleDialog(config: any): any {
                return {
                    ...config,
                    ariaModal: true,
                    restoreFocus: true,
                    autoFocus: 'first-tabbable',
                    hasBackdrop: true,
                    disableClose: false,
                    role: 'dialog'
                };
            }
        }

        class MockFilterPreferencesServiceLegacy {
            filterPreferences$ = of([]);
            isSaving$ = of(false);
            isClearing$ = of(false);

            initializeFilterPreferences(reportType: any) {
                return of([]);
            }

            clearFilterPreferences() {
                return of(true);
            }

            saveFilterPreferences(fieldNames: string[]) {
                return of(true);
            }
        }

        const mockReportServiceLegacy = new MockReportServiceLegacy();
        const mockCountryServiceLegacy = new MockCountryServiceLegacy();
        const mockSiteServiceLegacy = new MockSiteServiceLegacy();
        const mockDialogLegacy = new MockDialogLegacy();
        const mockAccessibilityServiceLegacy = new MockAccessibilityServiceLegacy();
        const mockFilterPreferencesServiceLegacy = new MockFilterPreferencesServiceLegacy();

        beforeEach(() => {
            TestBed.configureTestingModule({
                providers: [
                    { provide: SiteService, useValue: mockSiteServiceLegacy },
                    { provide: ReportService, useValue: mockReportServiceLegacy },
                    { provide: CountryService, useValue: mockCountryServiceLegacy },
                    { provide: MatDialog, useValue: mockDialogLegacy },
                    { provide: AccessibilityService, useValue: mockAccessibilityServiceLegacy },
                    { provide: FilterPreferencesService, useValue: mockFilterPreferencesServiceLegacy },
                ]
            });
        });

        afterEach(() => {
            if (legacyComponent) {
                legacyComponent.isLoading = false;
                legacyComponent.isFailed = false;
                legacyComponent.isLoadingPopup = false;
                legacyComponent.isSavingFilters = false;
                legacyComponent.isClearingFilters = false;
                legacyComponent.filterTabs = [];
            }

            try {
                sessionStorage.clear();
            } catch (e) {
                // Ignore storage errors in tests
            }
        });

        beforeEach(inject([CountryService, ReportService, SiteService, MatDialog, AccessibilityService, FilterPreferencesService],
            (
                countryService: CountryService,
                reportService: ReportService,
                siteService: SiteService,
                dialog: MatDialog,
                accessibilityService: AccessibilityService,
                filterPreferencesService: FilterPreferencesService,
            ) => {
                legacyComponent = new CampaignConversionComponent(
                    countryService,
                    reportService,
                    siteService,
                    dialog,
                    accessibilityService,
                    filterPreferencesService);
            }));

        it('Method ngOnInit SHOULD set correct campaign conversion reports WHEN called', () => {
            // given
            spyOn(legacyComponent, 'loadZoneId').and.stub();
            spyOn(legacyComponent, 'setPage').and.stub();
            spyOn(mockReportServiceLegacy.campaignDetail$, 'subscribe').and.stub();
            spyOn(legacyComponent as any, 'loadFilterPreferences').and.stub();

            // when
            legacyComponent.ngOnInit();

            // then
            expect((legacyComponent as any).loadFilterPreferences).toHaveBeenCalled();
            expect(mockReportServiceLegacy.campaignDetail$.subscribe).toHaveBeenCalled();
            expect(legacyComponent.loadZoneId).toHaveBeenCalled();
            expect(legacyComponent.setPage).toHaveBeenCalled();
        });

        it('Method setCurrentPageData SHOULD set correct campaign conversion reports and call method setPagination WHEN get conversions report successfully', () => {
            // given
            legacyComponent.isLoading = true;
            const siteId = 123;
            const conversion1: ConversionReportDetail = createConversionLegacy(123);
            const conversion2: ConversionReportDetail = createConversionLegacy(412);
            const expected = {
                content: [conversion1, conversion2],
                totalItems: 2
            };
            const conversionCount = 2;

            spyOn(mockReportServiceLegacy, 'getConversionReportDetails').and.returnValue(of(expected));
            spyOn(mockSiteServiceLegacy, 'getCurrentSiteId').and.returnValue(siteId);
            spyOn(legacyComponent, 'setPagination').and.stub();

            // when
            legacyComponent.setCurrentPageData();

            // then
            expect(legacyComponent.data).toEqual(expected.content);
            expect(legacyComponent.allItemsCount).toBe(conversionCount);
            expect(legacyComponent.isLoading).toBeFalsy();
            expect(legacyComponent.setPagination).toHaveBeenCalled();
        });

        it('Method showConversionDetails SHOULD open the ConversionDetailsComponent dialog with correct data', () => {
            const mockCampaignName = 'Sample Campaign';
            const mockCampaignId = 123;
            const mockConversionReport = createConversionLegacy(123);

            const mockConversionProducts: ConversionProduct[] = [
                new ConversionProduct(),
                new ConversionProduct(),
            ];

            spyOn(mockReportServiceLegacy, 'getConversionProducts').and.returnValue(of(mockConversionProducts));
            spyOn(mockDialogLegacy, 'open').and.stub();
            spyOn(mockAccessibilityServiceLegacy, 'configureAccessibleDialog').and.callThrough();

            legacyComponent.showConversionDetails(mockCampaignName, mockConversionReport, mockCampaignId);

            expect(mockAccessibilityServiceLegacy.configureAccessibleDialog).toHaveBeenCalledWith({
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
            expect(mockDialogLegacy.open).toHaveBeenCalledWith(ConversionDetailsComponent, {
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

        function createConversionLegacy(reward: number): ConversionReportDetail {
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

        it('Method onPageSizeChanged SHOULD update page size and reset to first page WHEN called', () => {
            // given
            const newPageSize = 25;
            legacyComponent.currentPage = 3;
            legacyComponent.currentPageSize = 10;
            legacyComponent.selectedPageSize = 10;
            legacyComponent.conditions = { page: 3 } as any;
            spyOn(legacyComponent, 'setPage').and.stub();

            // when
            legacyComponent.onPageSizeChanged(newPageSize);

            // then
            expect(legacyComponent.currentPageSize).toBe(newPageSize);
            expect(legacyComponent.selectedPageSize).toBe(newPageSize);
            expect(legacyComponent.currentPage).toBe(1);
            expect(legacyComponent.conditions.page).toBe(1);
            expect(legacyComponent.setPage).toHaveBeenCalledWith(1);
        });

        it('Method onClearFilters SHOULD call filterPreferencesService and clear local filter state WHEN called', () => {
            // given
            legacyComponent.filterTabs = [
                { name: 'Browser', key: 'browser', selected: true },
                { name: 'City', key: 'city', selected: true },
                { name: 'Country', key: 'country', selected: false }
            ];
            spyOn(mockFilterPreferencesServiceLegacy, 'clearFilterPreferences').and.stub();

            // when
            legacyComponent.onClearFilters();

            // then
            expect(mockFilterPreferencesServiceLegacy.clearFilterPreferences).toHaveBeenCalled();
            expect(legacyComponent.filterTabs[0].selected).toBe(false);
            expect(legacyComponent.filterTabs[1].selected).toBe(false);
            expect(legacyComponent.filterTabs[2].selected).toBe(false);
        });

        it('Method onSaveFilters SHOULD open save filter modal and handle save operation WHEN called', () => {
            // given
            spyOn(mockDialogLegacy, 'open').and.returnValue({
                afterClosed: () => of(true)
            });
            spyOn(mockAccessibilityServiceLegacy, 'configureAccessibleDialog').and.callFake((config) => config);
            legacyComponent.filterTabs = [
                { name: 'Browser', key: 'browser', selected: true },
                { name: 'City', key: 'city', selected: false },
                { name: 'Country', key: 'country', selected: true }
            ];

            // when
            legacyComponent.onSaveFilters([]);

            // then
            expect(mockDialogLegacy.open).toHaveBeenCalledWith(SaveFilterModalComponent, jasmine.any(Object));
            expect(mockAccessibilityServiceLegacy.configureAccessibleDialog).toHaveBeenCalled();
        });

        it('Getter selectedFiltersCount SHOULD return correct count of selected filters WHEN called', () => {
            // given
            legacyComponent.filterTabs = [
                { name: 'Browser', key: 'browser', selected: true },
                { name: 'City', key: 'city', selected: false },
                { name: 'Country', key: 'country', selected: true },
                { name: 'Device', key: 'device', selected: true }
            ];

            // when
            const result = legacyComponent.selectedFiltersCount;

            // then
            expect(result).toBe(3);
        });

        it('Getter selectedFilterTabs SHOULD return only selected filters WHEN called', () => {
            // given
            const browserTab = { name: 'Browser', key: 'browser', selected: true };
            const cityTab = { name: 'City', key: 'city', selected: false };
            const countryTab = { name: 'Country', key: 'country', selected: true };
            legacyComponent.filterTabs = [browserTab, cityTab, countryTab];

            // when
            const result = legacyComponent.selectedFilterTabs;

            // then
            expect(result).toEqual([browserTab, countryTab]);
            expect(result.length).toBe(2);
        });
    });
});
