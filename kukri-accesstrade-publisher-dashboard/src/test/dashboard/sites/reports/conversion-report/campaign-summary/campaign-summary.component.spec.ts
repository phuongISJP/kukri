import { inject, TestBed } from "@angular/core/testing";
import { Observable, of } from "rxjs";
import {
    CampaignSummary,
    ConversionReportConditions,
    ConversionReportDetails,
    CountryService,
    LocalizationService,
    localStorageName,
    ReportService,
    SiteService
} from "src/app";
import {
    CampaignSummaryComponent
} from "src/app/dashboard/sites/reports/conversion-report/campaign-summary/campaign-summary.component";

class MockReportService {

    getConversionReport() {
    }

    getConversionCampaignSummaryReport() {
    }

    requestConversionReportForAsyncExport() {
    }

    onTriggerCampaignSummary() { }
}


class MockLocalizationService {
    localizeWithParameters(localizationString: string, parameters = {}): Observable<string> {
        return Observable.of("");
    }
};

class MockCountryService {
    isPendingFormerchantPayment() { }
    isMerchantPaymentApprovedEnable() { }
    loadZoneId() { }
}

class MockSiteService {

    getCurrentSiteId() {
    }
}

describe('Test CampaignSummayComponent: ', () => {
    let underTest: CampaignSummaryComponent;
    let mockReportService: MockReportService = new MockReportService();
    let mockLocalizationService: MockLocalizationService = new MockLocalizationService();
    let mockCountryService: MockCountryService = new MockCountryService();
    let mockSiteService: MockSiteService = new MockSiteService();
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                { provide: ReportService, useValue: mockReportService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: CountryService, useValue: mockCountryService }
            ]
        });
    });

    beforeEach(inject([SiteService, ReportService, LocalizationService, CountryService],
        (
            siteService: SiteService,
            reportService: ReportService,
            localizationService: LocalizationService,
            countryService: CountryService
        ) => {
            underTest = new CampaignSummaryComponent(
                reportService,
                siteService,
                countryService,
                localizationService);
        }));

    it('Method ngOnInit SHOULD set correct data WHEN called', () => {
        // given
        spyOn(underTest, 'setPage').and.stub();
        spyOn(underTest, 'loadZoneId').and.stub();
        spyOn(mockReportService, 'onTriggerCampaignSummary').and.returnValue(of(true));

        // when
        underTest.ngOnInit();

        // then
        expect(mockReportService.onTriggerCampaignSummary).toHaveBeenCalled();
        expect(underTest.loadZoneId).toHaveBeenCalled();
        expect(underTest.setPage).toHaveBeenCalled();
    });

    it('Method setCurrentPageData SHOULD set correct conversion campaign summary reports and call method setPagination WHEN get conversions report successfully', () => {
        // given
        underTest.conditions = new ConversionReportConditions();
        underTest.conditions.page = 1;
        underTest.conditions.limit = 10;
        const conversion1: CampaignSummary = createConversionCampaignSummary(123);
        const conversion2: CampaignSummary = createConversionCampaignSummary(412);
        const conversionReportItems: CampaignSummary[] = [conversion1, conversion2];
        const totalReward: number = 535;
        const totalConversionsCount: number = 250;
        const isPostbackEnabled: boolean = false;
        const campaignCount: number = 2;
        const expected: ConversionReportDetails = new ConversionReportDetails(conversionReportItems, totalReward, totalConversionsCount, isPostbackEnabled, campaignCount, 'USD');

        const response: Observable<any> = of(expected);
        spyOn(localStorage, 'setItem').and.stub();
        spyOn(mockReportService, 'getConversionCampaignSummaryReport').and.returnValue(response);
        spyOn(mockSiteService, 'getCurrentSiteId').and.stub();
        spyOn(underTest, 'setPagination').and.stub();

        // when
        underTest.setCurrentPageData();

        // then
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.isFailed).toBeFalsy();
        expect(underTest.data).toEqual(conversionReportItems);
        expect(underTest.currentPageData).toEqual(conversionReportItems);
        expect(underTest.allItemsCount).toEqual(campaignCount);
        expect(underTest.isPostbackEnabled).toEqual(isPostbackEnabled);
        expect(underTest.setPagination).toHaveBeenCalled();
        expect(localStorage.setItem).toHaveBeenCalledWith(localStorageName.conversionReport, JSON.stringify(underTest.conditions));
    });

    function createConversionCampaignSummary(reward: number): CampaignSummary {
        let conversion: CampaignSummary = new CampaignSummary();
        conversion.totalReward = reward;
        conversion.campaignName = 'campaignName';
        conversion.completed = true;
        return conversion;
    }
});
