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
describe('Test CampaignConversionComponent: ', () => {
    let underTest: CampaignConversionComponent;
    const mockReportService: MockReportService = new MockReportService();
    const mockCountryService: MockCountryService = new MockCountryService();
    const mockSiteService: MockSiteService = new MockSiteService();
    const mockDialog = new MockDialog();
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                { provide: ReportService, useValue: mockReportService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: MatDialog, useValue: mockDialog },
            ]
        });
    });

    beforeEach(inject([CountryService, ReportService, SiteService, MatDialog],
        (
            countryService: CountryService,
            reportService: ReportService,
            siteService: SiteService,
            dialog: MatDialog,
        ) => {
            underTest = new CampaignConversionComponent(
                countryService,
                reportService,
                siteService,
                dialog);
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

        underTest.showConversionDetails(mockCampaignName, mockConversionReport, mockCampaignId);

        expect(mockDialog.open).toHaveBeenCalledWith(ConversionDetailsComponent, {
            data: {
                campaignName: mockCampaignName,
                transactionId: mockConversionReport.verificationId,
                conversionProducts: mockConversionProducts,
            },
            width: '930px',
            height: '80%',
            disableClose: false,
            panelClass: 'flexible-screen-dialog'
        });
    });

    function createConversion(reward: number): ConversionReport {
        const conversion: ConversionReport = new ConversionReport();
        conversion.reward = reward;
        conversion.campaignName = 'campaignName';
        return conversion;
    }
});
