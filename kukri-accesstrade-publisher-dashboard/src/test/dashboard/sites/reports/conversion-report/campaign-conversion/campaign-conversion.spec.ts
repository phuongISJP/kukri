import {
    inject,
    TestBed
} from "@angular/core/testing";
import {  of } from "rxjs";
import { MatDialog } from "@angular/material";
import {
    ActivatedRoute
} from "@angular/router";
import {
    ConversionReport,
    CountryService,
    ReportService,
    SiteService
} from "src/app";
import { CampaignConversionComponent } from "src/app/dashboard/sites/reports/conversion-report/campaign-conversion/campaign-conversion.component";

class MockReportService {

    getConversionReportDetails() {
    }

    getConversionProducts() {
    }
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
    let mockReportService: MockReportService = new MockReportService();
    let mockCountryService: MockCountryService = new MockCountryService();
    let mockSiteService: MockSiteService = new MockSiteService();
    let mockDialog = new MockDialog();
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

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.loadZoneId).toHaveBeenCalled();
        expect(underTest.setPage).toHaveBeenCalled();
    });

    it('Method setCurrentPageData SHOULD set correct campaign conversion reports and call method setPagination WHEN get conversions report successfully', () => {
        // given
        const conversion1: ConversionReport = createConversion(123);
        const conversion2: ConversionReport = createConversion(412);
        const expected = [conversion1, conversion2];
        const conversionCount: number = 2;

        spyOn(mockReportService, 'getConversionReportDetails').and.returnValue(of(expected));
        spyOn(underTest, 'setPagination').and.stub();
        spyOn(mockSiteService, 'getCurrentSiteId').and.stub();

        // when
        underTest.setCurrentPageData();

        // then
        expect(underTest.data).toBe(expected);
        expect(underTest.allItemsCount).toBe(conversionCount);
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.setPagination).toHaveBeenCalled();
    });

        
    function createConversion(reward: number): ConversionReport {
        let conversion: ConversionReport = new ConversionReport();
        conversion.reward = reward;
        conversion.campaignName = 'campaignName';
        return conversion;
    }
});