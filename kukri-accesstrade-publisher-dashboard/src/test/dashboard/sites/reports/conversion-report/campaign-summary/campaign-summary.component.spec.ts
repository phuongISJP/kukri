import { inject, TestBed } from "@angular/core/testing";
import { ActivatedRoute, Router } from "@angular/router";
import { Observable, of, throwError } from "rxjs";
import { CampaignSummary, ConversionReportDetails, CountryService, LocalizationService, ReportService, SiteService } from "src/app";
import { CampaignSummaryComponent } from "src/app/dashboard/sites/reports/conversion-report/campaign-summary/campaign-summary.component";

class MockReportService {

    getConversionReport() {
    }

    getConversionCampaignSummaryReport() {
    }

    getConversionSummary() {
    }

    getConversionProducts() {
    }

    requestConversionReportForAsyncExport() {
    }
}


class MockLocalizationService {
    localizeWithParameters(localizationString: string, parameters = {}): Observable<string> {
        return Observable.of("");
    }
};

class MockCountryService {
    isPendingFormerchantPayment() { }
}

class MockSiteService {

    getCurrentSiteId() {
    }
}


class MockRouter {
    navigate(): void { };
}


class MockActivatedRoute {

}

describe('Test CampaignSummayComponent: ', () => {
    let underTest: CampaignSummaryComponent;
    let mockReportService: MockReportService = new MockReportService();
    let mockLocalizationService: MockLocalizationService = new MockLocalizationService();
    let mockCountryService: MockCountryService = new MockCountryService();
    let mockSiteService: MockSiteService = new MockSiteService();
    let mockRouter = new MockRouter();
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                { provide: ReportService, useValue: mockReportService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: ActivatedRoute, useValue: { params: Observable.of({ target: 'referral' }) } },
                { provide: Router, useValue: mockRouter },
            ]
        });
    });

    beforeEach(inject([SiteService, ReportService, LocalizationService, CountryService, ActivatedRoute, Router],
        (
            siteService: SiteService,
            reportService: ReportService,
            localizationService: LocalizationService,
            countryService: CountryService,
            activatedRoute: ActivatedRoute,
            router: Router
        ) => {
            underTest = new CampaignSummaryComponent(
                reportService,
                siteService,
                countryService,
                localizationService,
                activatedRoute,
                router);
        }));

    it('Method setCurrentPageData SHOULD set correct conversion campaign summary reports and call method setPagination WHEN get conversions report successfully', () => {
        // given
        const conversion1: CampaignSummary = createConversionCampaignSummary(123);
        const conversion2: CampaignSummary = createConversionCampaignSummary(412);
        const conversionReportItems: CampaignSummary[] = [conversion1, conversion2];
        const totalReward: number = 535;
        const totalConversionsCount: number = 250;
        const isPostbackEnabled: boolean = false;
        const campaignCount: number = 2;
        const expected: ConversionReportDetails = new ConversionReportDetails(conversionReportItems, totalReward, totalConversionsCount, false, 2, 'USD');

        const response: Observable<ConversionReportDetails> = Observable.of(expected);
        spyOn(mockReportService, 'getConversionCampaignSummaryReport').and.returnValue(response);
        spyOn(mockSiteService, 'getCurrentSiteId').and.stub();
        spyOn(underTest, 'setPagination').and.stub();

        // when
        underTest.setCurrentPageData();

        // then
        expect(underTest.data).toBe(conversionReportItems);
        expect(underTest.currentPageData).toBe(conversionReportItems);
        expect(underTest.totalReward).toBe(totalReward);
        expect(underTest.totalConversionsCount).toBe(totalConversionsCount);
        expect(underTest.allItemsCount).toBe(campaignCount);
        expect(underTest.isPostbackEnabled).toBe(isPostbackEnabled);
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.setPagination).toHaveBeenCalled();
    });
    function createConversionCampaignSummary(reward: number): CampaignSummary {
        let conversion: CampaignSummary = new CampaignSummary();
        conversion.totalReward = reward;
        conversion.campaignName = 'campaignName';
        conversion.completed = true;
        return conversion;
    }


});