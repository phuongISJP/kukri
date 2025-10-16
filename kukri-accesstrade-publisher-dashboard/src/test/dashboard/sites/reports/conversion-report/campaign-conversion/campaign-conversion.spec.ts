import { inject, TestBed } from "@angular/core/testing";
import { of } from "rxjs";
import {
    ConversionDetailsComponent
} from "../../../../../../app/dashboard/sites/reports/conversion-report/conversion-details/conversion-details.component";
import { MatDialog } from "@angular/material/dialog";
import { AccessibilityService } from "../../../../../../app/shared/services/common/accessibility.service";
import { FilterTab } from "../../../../../../app/shared/components/filter-tabs/filter-tabs.component";
import { SaveFilterModalComponent } from "../../../../../../app/shared/components/save-filter-modal/save-filter-modal.component";
import { SiteService, ReportService, CountryService, FilterPreferencesService, ConversionReport, ConversionProduct } from "../../../../../../app";
import { ReportType } from "../../../../../../app/shared/constants/reports/common-report";
import { CampaignConversionComponent } from "../../../../../../app/dashboard/sites/reports/conversion-report/campaign-conversion/campaign-conversion.component";

class MockReportService {

    getConversionReportDetails() {
    }

    getConversionProducts() {
    }
    campaignDetail$ = of({});
}

class MockCountryService {
    getZoneId() { }
}

class MockSiteService {

    getCurrentSiteId(): number { return 0; };
}

class MockDialog {
    open(): any {
        return {
            afterClosed: () => of(true)
        };
    }
}

class MockAccessibilityService {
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

class MockFilterPreferencesService {
    filterPreferences$ = of([]);
    isSaving$ = of(false);
    isClearing$ = of(false);

    initializeFilterPreferences(reportType: any) {
        return of([]);
    }

    clearFilterPreferences() {
        return of(true);
    }

    updateFilterPreferences(reportType: ReportType, fieldNames: string[]) {
        return of(true);
    }

    saveFilterPreferences(fieldNames: string[]) {
        return of(true);
    }
}
describe('Test CampaignConversionComponent: ', () => {
    let underTest: CampaignConversionComponent;
    const mockReportService: MockReportService = new MockReportService();
    const mockCountryService: MockCountryService = new MockCountryService();
    const mockSiteService: MockSiteService = new MockSiteService();
    const mockDialog = new MockDialog();
    const mockAccessibilityService = new MockAccessibilityService();
    const mockFilterPreferencesService = new MockFilterPreferencesService();
    
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                { provide: ReportService, useValue: mockReportService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: MatDialog, useValue: mockDialog },
                { provide: AccessibilityService, useValue: mockAccessibilityService },
                { provide: FilterPreferencesService, useValue: mockFilterPreferencesService },
            ]
        });
    });

    afterEach(() => {
        if (underTest) {
            underTest.isLoading = false;
            underTest.isFailed = false;
            underTest.isLoadingPopup = false;
            underTest.isSavingFilters = false;
            underTest.isClearingFilters = false;
            underTest.filterTabs = [];
        }
        
        try {
            sessionStorage.clear();
        } catch (e) {
        }
        // Avoid manipulating Jasmine clock here; it interferes with Zone.js async tests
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
            underTest = new CampaignConversionComponent(
                countryService,
                reportService,
                siteService,
                dialog,
                accessibilityService,
                filterPreferencesService);
        }));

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

    it('Method setCurrentPageData SHOULD set correct campaign conversion reports and call method setPagination WHEN get conversions report successfully', () => {
        // given
        underTest.isLoading = true;
        const siteId = 123;
        const conversion1: ConversionReport = createConversion(123);
        const conversion2: ConversionReport = createConversion(412);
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
        expect(underTest.data).toEqual(expected.content);
        expect(underTest.allItemsCount).toBe(conversionCount);
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.setPagination).toHaveBeenCalled();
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

    function createConversion(reward: number): ConversionReport {
        const conversion: ConversionReport = new ConversionReport();
        conversion.reward = reward;
        conversion.campaignName = 'campaignName';
        return conversion;
    }
});
