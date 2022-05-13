import { TestBed, inject } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import {
    PublisherAccountService,
    CountryService,
    ReportService,
    LocalStorageService,
    HomeComponent,
    RewardSummaryReport,
    EngagementSummaryReport,
    MomentService,
    AcademyPost,
    SiteService,
    CampaignService,
    Brand,
    Site,
    socialMediaType,
    OnboardingQuestionProgresses
} from '../../../app';
import { ActivatedRoute, Router, Params } from '@angular/router';

export class MockRouter {
    navigate(): void { };
    navigateByUrl(): void { };
};

class MockPublisherAccountService {
    generateSingleSignOnKey(): Observable<string> { return null };
    getOnboardingQuestionProgress(): Observable<string> { return null };
};

class MockMomentService {
};

class MockReportService {
    getMonthlyEngagementReport(zoneId: string): Observable<EngagementSummaryReport> {
        return Observable.of(null);
    }
    getRewardsSummaryReport(zoneId: string): Observable<RewardSummaryReport> {
        return Observable.of(null);
    }
};

class MockCountryService {
    getZoneId(): Observable<String> {
        return Observable.of(null);
    }
};

class MockLocalStorageService {
    getStringItem(): string { return null };
};

class MockCampaignService {
    getCampaignsAvailableForInfluencer(): Observable<any> { return null; }
}

class MockSiteService {
    getCurrentSiteId(): string { return null; };
    listSites(): string { return null; };
    setCurrentSiteId(): void {
        return;
    }
};

describe('HomeComponent', () => {
    let underTest: HomeComponent;
    const mockPublisherAccountService = new MockPublisherAccountService();
    let mockRouter = new MockRouter();
    const mockReportService = new MockReportService();
    const mockCountryService = new MockCountryService();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockMomentService = new MockMomentService();
    const mockCampaignService = new MockCampaignService();
    const mockSiteService = new MockSiteService();

    beforeEach(() => {
        mockRouter = {
            navigate: jasmine.createSpy('navigate'),
            navigateByUrl: jasmine.createSpy('navigateByUrl')
        };
        TestBed.configureTestingModule({
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: ReportService, useValue: mockReportService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: MockCampaignService, useValue: mockCampaignService },
                { provide: MockSiteService, useValue: mockSiteService }
            ]
        });
    });

    beforeEach(inject([Router, PublisherAccountService, ReportService, CountryService, LocalStorageService, MomentService, MockCampaignService, MockSiteService],
        (router: Router,
            publisherAccountService: PublisherAccountService,
            reportService: ReportService,
            countryService: CountryService,
            localStorageService: LocalStorageService,
            momentService: MomentService,
            campaignService: CampaignService,
            siteService: SiteService) => {
            underTest = new HomeComponent(router, publisherAccountService, reportService, countryService, localStorageService, momentService, campaignService, siteService);
        }));

    it('Method ngOnInit SHOULD set correct data WHEN API call is successful', () => {
        // given
        spyOn(underTest, 'checkOnboardingQuestionProgress').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.checkOnboardingQuestionProgress).toHaveBeenCalled();
    });

    it('Method handleHomeComponent SHOULD set correct data WHEN API call is successful', () => {
        // given
        let site: Site = createSite(1, "test1", "url1", socialMediaType.facebook);
        const countryCode = 'ID';
        const expectedAes256Secret = 'elaPvlF8F5UGvsg+xeJXX3WTrOmJ+IZYwwg0rg8fePN8KgkyBSUnG90/dRHat7IckJnD1Uk+uYppgIW/3ZmrTflUT/+W3OpkiMJ5EorK418=';
        const expectedAcademyData = initAcademyData(expectedAes256Secret);
        const expectedAcademmySeeMoreUrl = `https://academy.accesstrade.global/autologin.php?secret=${expectedAes256Secret}&redirect=influencer-marketing-19`;
        spyOn(mockPublisherAccountService, 'generateSingleSignOnKey').and.returnValue(Observable.of(expectedAes256Secret));
        spyOn(underTest, 'getSummaryReport').and.stub();
        spyOn(underTest, 'initConditions').and.stub();
        spyOn(mockLocalStorageService, 'getStringItem').and.returnValue(countryCode);
        spyOn(underTest, 'getCategoryCampaigns').and.stub();
        spyOn(underTest, 'setCurrentSite').and.stub();

        // when
        underTest.handleHomeComponent(site);

        // then
        expect(underTest.academyData).toEqual(expectedAcademyData);
        expect(underTest.academySeeMoreUrl).toEqual(expectedAcademmySeeMoreUrl);
        expect(underTest.getSummaryReport).toHaveBeenCalled();
        expect(underTest.initConditions).toHaveBeenCalled();
        expect(underTest.countryCode).toEqual(countryCode);
        expect(underTest.getCategoryCampaigns).toHaveBeenCalled();
        expect(underTest.setCurrentSite).toHaveBeenCalledWith(site);
    });

    it('Method openSearch SHOULD navigate to search page WHEN called', () => {
        // when
        underTest.openSearch();

        // then
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/product-search']);
    });

    function initAcademyData(aes256Secret: string): any {
        const shareSponsoredAdLinkPost = new AcademyPost(
            'assets/images/accesstrade-academy.png',
            `https://academy.accesstrade.global/autologin.php?secret=${aes256Secret}&redirect=how-to-share-sponsored-ad-link-in-facebook-2519`,
            'How to share sponsored ad link in Facebook?');
        return [shareSponsoredAdLinkPost];
    }

    it('Method getSummaryReport SHOULD set correct summary report WHEN summary API call is successful', () => {
        // given
        const zoneId = "Asia/Jakarta";
        const engagementSummaryReport = new EngagementSummaryReport();
        const rewardSummaryReport = new RewardSummaryReport();
        spyOn(mockCountryService, "getZoneId").and.returnValue(Observable.of(zoneId));
        spyOn(mockReportService, "getMonthlyEngagementReport").and.returnValue(Observable.of(engagementSummaryReport));
        spyOn(mockReportService, "getRewardsSummaryReport").and.returnValue(Observable.of(rewardSummaryReport));
        spyOn(underTest, 'hideLoader').and.stub();

        // when
        underTest.getSummaryReport();

        // then
        expect(underTest.zoneId).toBe(zoneId);
        expect(underTest.engagementSummaryReport).toBe(engagementSummaryReport);
        expect(underTest.rewardSummaryReport).toBe(rewardSummaryReport);
    });

    it('Method getCategoryCampaigns SHOULD set correct brands WHEN API call is successful', () => {
        //given
        const brand1 = { id: '1', name: 'brand1', imageUrl: 'imageUrl1' };
        const brand2 = { id: '2', name: 'brand2', imageUrl: 'imageUrl2' };
        const brand3 = { id: '3', name: 'brand3', imageUrl: 'imageUrl3' };
        const ecommerceBrands = [brand2, brand1, brand3];
        const ecommerceBrandsSorted = [brand1, brand2, brand3];
        const financialBrands = [brand2, brand1];
        const financialBrandsSorted = [brand1, brand2];
        const othersBrands = [brand3];
        const brandMap = { 'E-Commerce': ecommerceBrands, 'Financial': financialBrands, 'Others': othersBrands };
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue('1');
        spyOn(mockCampaignService, 'getCampaignsAvailableForInfluencer').and.returnValue(Observable.of(brandMap));
        spyOn(underTest, 'initScript').and.stub();

        // when
        underTest.getCategoryCampaigns();

        // then
        expect(underTest.ecommerceBrands).toEqual(ecommerceBrandsSorted);
        expect(underTest.financialBrands).toEqual(financialBrandsSorted);
        expect(underTest.othersBrands).toEqual(othersBrands);
        expect(underTest.initScript).toHaveBeenCalled();
    });

    it('Method redirectSearch SHOULD navigate correct url WHEN keyword is not null', () => {
        // when
        underTest.redirectSearch('nike');

        // then
        expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/dashboard/search?keyword=nike');
    });

    it('Method redirectSearch SHOULD navigate correct url WHEN keyword is null', () => {
        // when
        underTest.redirectSearch(null);

        // then
        expect(mockRouter.navigateByUrl).not.toHaveBeenCalled();
    });

    it('Method redirectBrand SHOULD navigate correct url WHEN called', () => {
        // when
        underTest.redirectBrand('e-commerce', 'AXA(Cancer-Insurance-Online&[]=+-.*^%$pattern#@!)');

        // then
        expect(mockRouter.navigate).toHaveBeenCalledWith(['dashboard', 'e-commerce', 'brand-details'], Object({ queryParams: Object({ brand: 'AXA%28Cancer%2dInsurance%2dOnline%26%5B%5D%3D%2B%2d%2e%2a%5E%25%24pattern%23%40%21%29' }) }));
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to edit page WHEN API onboardingQuestionProgress is SOCIAL_MEDIA_ACCOUNT and sites size greater than or equal to 1', () => {
        // given
        let site1: Site = createSite(1, "test1", "url1", socialMediaType.facebook);
        let site2: Site = createSite(2, "test2", "url2", socialMediaType.facebook);
        const sites = [site2, site1];
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(mockSiteService, 'listSites').and.returnValue(Observable.of(sites));
        spyOn(mockPublisherAccountService, 'getOnboardingQuestionProgress').and.returnValue(Observable.of(OnboardingQuestionProgresses.SOCIAL_MEDIA_ACCOUNT));

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/onboarding-question/first-question/edit-account', 2]);
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to first question add account page WHEN API onboardingQuestionProgress is SOCIAL_MEDIA_ACCOUNT and sites size is 0', () => {
        // given
        const sites = [];
        spyOn(mockSiteService, 'listSites').and.returnValue(Observable.of(sites));
        spyOn(mockPublisherAccountService, 'getOnboardingQuestionProgress').and.returnValue(Observable.of(OnboardingQuestionProgresses.SOCIAL_MEDIA_ACCOUNT));
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/onboarding-question/first-question/add-account']);
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to second question page WHEN API onboardingQuestionProgress is AFFILIATE_MARKETING_EXPERIENCE', () => {
        // given
        const sites = [];
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(mockSiteService, 'listSites').and.returnValue(Observable.of(sites));
        spyOn(mockPublisherAccountService, 'getOnboardingQuestionProgress').and.returnValue(Observable.of(OnboardingQuestionProgresses.AFFILIATE_MARKETING_EXPERIENCE));

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/onboarding-question/second-question']);
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to third question page WHEN API onboardingQuestionProgress is CONTACT_INFO', () => {
        // given
        const sites = [];
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(mockSiteService, 'listSites').and.returnValue(Observable.of(sites));
        spyOn(mockPublisherAccountService, 'getOnboardingQuestionProgress').and.returnValue(Observable.of(OnboardingQuestionProgresses.CONTACT_INFO));

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/onboarding-question/third-question']);
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to dashboard page WHEN API onboardingQuestionProgress is FINISH', () => {
        // given
        const sites = [];
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(underTest, 'handleHomeComponent').and.stub();
        spyOn(mockSiteService, 'listSites').and.returnValue(Observable.of(sites));
        spyOn(mockPublisherAccountService, 'getOnboardingQuestionProgress').and.returnValue(Observable.of(OnboardingQuestionProgresses.FINISH));

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(underTest.handleHomeComponent).toHaveBeenCalled();
    });

    it('Method setCurrentSite SHOULD set correct site number into localStorage WHEN called', () => {
        //given 
        const site: Site = new Site();
        site.id = 1;
        site.name = 'site 1';
        site.status = 'APPROVED';
        spyOn(mockSiteService, 'setCurrentSiteId').and.stub();

        // when
        underTest.setCurrentSite(site);

        // then
        expect(mockSiteService.setCurrentSiteId).toHaveBeenCalledTimes(1);
    });

    function createSite(id: number, name: string, url: string, socialMediaType: string): Site {
        let site: Site = new Site();
        site.id = id;
        site.name = name;
        site.url = url;
        site.status = 'APPROVED';
        site.socialMediaType = socialMediaType;
        return site;
    }
});
