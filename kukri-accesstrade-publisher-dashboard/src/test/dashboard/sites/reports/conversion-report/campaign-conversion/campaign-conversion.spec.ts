import { inject, TestBed } from "@angular/core/testing";
import { of } from "rxjs";
import {
    ConversionProduct,
    ConversionReport,
    CountryService,
    ReportService,
    SiteService
} from "src/app";
import {
    CampaignConversionComponent
} from "src/app/dashboard/sites/reports/conversion-report/campaign-conversion/campaign-conversion.component";
import {
    ConversionDetailsComponent
} from "../../../../../../app/dashboard/sites/reports/conversion-report/conversion-details/conversion-details.component";
import { MatDialog } from "@angular/material/dialog";
import { AccessibilityService } from "../../../../../../app/shared/services/common/accessibility.service";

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
    open(): void { };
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
describe('Test CampaignConversionComponent: ', () => {
    let underTest: CampaignConversionComponent;
    const mockReportService: MockReportService = new MockReportService();
    const mockCountryService: MockCountryService = new MockCountryService();
    const mockSiteService: MockSiteService = new MockSiteService();
    const mockDialog = new MockDialog();
    const mockAccessibilityService = new MockAccessibilityService();
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                { provide: ReportService, useValue: mockReportService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: MatDialog, useValue: mockDialog },
                { provide: AccessibilityService, useValue: mockAccessibilityService },
            ]
        });
    });

    beforeEach(inject([CountryService, ReportService, SiteService, MatDialog, AccessibilityService],
        (
            countryService: CountryService,
            reportService: ReportService,
            siteService: SiteService,
            dialog: MatDialog,
            accessibilityService: AccessibilityService,
        ) => {
            underTest = new CampaignConversionComponent(
                countryService,
                reportService,
                siteService,
                dialog,
                accessibilityService);
        }));

    it('Method ngOnInit SHOULD set correct campaign conversion reports WHEN called', () => {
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

    function createConversion(reward: number): ConversionReport {
        const conversion: ConversionReport = new ConversionReport();
        conversion.reward = reward;
        conversion.campaignName = 'campaignName';
        return conversion;
    }
});
