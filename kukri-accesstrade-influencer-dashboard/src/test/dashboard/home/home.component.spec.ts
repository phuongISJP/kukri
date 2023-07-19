import {inject, TestBed} from '@angular/core/testing';
import {Observable, of} from 'rxjs';
import {
    AcademyPost,
    Brand,
    BrandCacheData, BrandDetails,
    CacheService,
    CampaignService, CategoryTypeValue,
    CountryService,
    CreativeDetails,
    CreativeService,
    EngagementSummaryReport,
    HomeComponent,
    LocalStorageService,
    MomentService,
    Notification,
    NotificationService,
    notificationStyle,
    notificationType,
    PublisherAccountService,
    ReportService,
    RewardSummaryReport,
    ScrollCacheData,
    SiteService
} from '../../../app';
import {Router} from '@angular/router';
import {MatDialog} from '@angular/material/dialog';

export class MockRouter {
    navigate(...params: any): void {
    };

    navigateByUrl(...params: any): void {
    };
};

class MockPublisherAccountService {
    generateSingleSignOnKey(): Observable<string> {
        return null
    };

    getOnboardingQuestionProgress(): Observable<string> {
        return null
    };
};

class MockMomentService {
};

class MockReportService {
    getMonthlyEngagementReport(zoneId: string): Observable<EngagementSummaryReport> {
        return of(null);
    }

    getRewardsSummaryReport(zoneId: string): Observable<RewardSummaryReport> {
        return of(null);
    }
};

class MockCountryService {
    getZoneId(): Observable<String> {
        return of(null);
    }
};

class MockLocalStorageService {
    getStringItem(): string {
        return null
    };

    getBooleanItem(key: string): boolean {
        return true;
    }
};

class MockCampaignService {
    getCampaignsAvailableForInfluencer(siteId: number): Observable<any> {
        return null;
    }
}

class MockSiteService {
    getCurrentSiteId(): string {
        return null;
    };

    listSites(): string {
        return null;
    };

    setCurrentSiteId(): void {
        return;
    }
};

class MockNotificationService {
    listNotifications(): Observable<Notification[]> {
        return of([]);
    }

    insertViewedNotifications(): Observable<number> {
        return of(1)
    }
}

class MockMatDialog {
    open(): void {
    };
}

class MockCreativeService {
    findCreatives(siteId, keyword, currentBrandName, campaignCategoryType, sortBy, sortTye, size) : Observable<BrandDetails[]> {
        return of(null);
    }
}

class MockCacheService {
    set(name: string, data: any) {

    }
}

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
    const mockNotificationService: MockNotificationService = new MockNotificationService();
    const mockCreativeService = new MockCreativeService();
    const mockCacheService = new MockCacheService();
    const mockMatDialog: MockMatDialog = new MockMatDialog()

    beforeEach(() => {
        mockRouter = {
            navigate: jasmine.createSpy('navigate'),
            navigateByUrl: jasmine.createSpy('navigateByUrl')
        };
        TestBed.configureTestingModule({
            providers: [
                {provide: Router, useValue: mockRouter},
                {provide: PublisherAccountService, useValue: mockPublisherAccountService},
                {provide: ReportService, useValue: mockReportService},
                {provide: CountryService, useValue: mockCountryService},
                {provide: LocalStorageService, useValue: mockLocalStorageService},
                {provide: MomentService, useValue: mockMomentService},
                {provide: MockCampaignService, useValue: mockCampaignService},
                {provide: MockSiteService, useValue: mockSiteService},
                {provide: NotificationService, useValue: mockNotificationService},
                {provide: CreativeService, useValue: mockCreativeService},
                {provide: CacheService, useValue: mockCacheService},
                {provide: MatDialog, useValue: mockMatDialog},
            ]
        });
    });

    beforeEach(inject([Router, PublisherAccountService, ReportService, CountryService, LocalStorageService, MomentService, MockCampaignService, MockSiteService, NotificationService, CreativeService, CacheService, MatDialog],
        (router: Router,
         publisherAccountService: PublisherAccountService,
         reportService: ReportService,
         countryService: CountryService,
         localStorageService: LocalStorageService,
         momentService: MomentService,
         campaignService: CampaignService,
         siteService: SiteService,
         notificationService: NotificationService,
         creativeService: CreativeService,
         cacheService: CacheService,
         dialog: MatDialog) => {
            underTest = new HomeComponent(router, publisherAccountService, reportService, countryService, localStorageService, momentService, campaignService, siteService, notificationService, creativeService, cacheService, dialog);
        }));

    it('Method ngOnInit SHOULD set correct data WHEN API call is successful', () => {
        // given
        spyOn(underTest, 'handleHomeComponent').and.stub();
        spyOn(underTest, 'openNotificationDialog').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.handleHomeComponent).toHaveBeenCalled();
        expect(underTest.openNotificationDialog).toHaveBeenCalled();
    });

    it('Method handleHomeComponent SHOULD set correct data WHEN API call is successful', () => {
        // given
        const countryCode = 'ID';
        const expectedAes256Secret = 'elaPvlF8F5UGvsg+xeJXX3WTrOmJ+IZYwwg0rg8fePN8KgkyBSUnG90/dRHat7IckJnD1Uk+uYppgIW/3ZmrTflUT/+W3OpkiMJ5EorK418=';
        const expectedInPageLink = initInPageLink(expectedAes256Secret);
        const expectedAcademyData = initAcademyData(expectedAes256Secret);
        const expectedAcademmySeeMoreUrl = `https://academy.accesstrade.global/autologin.php?secret=${expectedAes256Secret}&redirect=influencer-marketing-19`;
        spyOn(mockPublisherAccountService, 'generateSingleSignOnKey').and.returnValue(of(expectedAes256Secret));
        spyOn(underTest, 'getSummaryReport').and.stub();
        spyOn(underTest, 'initConditions').and.stub();
        spyOn(mockLocalStorageService, 'getStringItem').and.returnValue(countryCode);
        spyOn(underTest, 'getCategoryCampaigns').and.stub();

        // when
        underTest.handleHomeComponent();

        // then
        expect(underTest.academyData).toEqual(expectedAcademyData);
        expect(underTest.academySeeMoreUrl).toEqual(expectedAcademmySeeMoreUrl);
        expect(underTest.getSummaryReport).toHaveBeenCalled();
        expect(underTest.initConditions).toHaveBeenCalled();
        expect(underTest.countryCode).toEqual(countryCode);
        expect(underTest.getCategoryCampaigns).toHaveBeenCalled();
        expect(underTest.inpageLink).toEqual(expectedInPageLink);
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
        spyOn(mockCountryService, "getZoneId").and.returnValue(of(zoneId));
        spyOn(mockReportService, "getMonthlyEngagementReport").and.returnValue(of(engagementSummaryReport));
        spyOn(mockReportService, "getRewardsSummaryReport").and.returnValue(of(rewardSummaryReport));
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
        underTest.siteId = '1';
        underTest.shouldBeRows = 2;
        underTest.limitToBreakRows = 10;
        underTest.defaultRows = 1;
        const brand1 = {id: '1', name: 'brand1', imageUrl: 'imageUrl1'};
        const brand2 = {id: '2', name: 'brand2', imageUrl: 'imageUrl2'};
        const brand3 = {id: '3', name: 'brand3', imageUrl: 'imageUrl3'};
        const ecommerceBrands = [brand2, brand1, brand3];
        const ecommerceBrandsSorted = [brand1, brand2, brand3];
        const financialBrands = [brand2, brand1];
        const financialBrandsSorted = [brand1, brand2];
        const othersBrands = [brand3];
        const brandMap = {'E-Commerce': ecommerceBrands, 'Financial': financialBrands, 'Others': othersBrands};
        let ecommerceRows = 1, financialRows = 1, othersRows = 1;
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue('1');
        spyOn(mockCampaignService, 'getCampaignsAvailableForInfluencer').and.returnValue(of(brandMap));
        spyOn(underTest, 'initScript').withArgs(1, 1, 1).and.stub();

        // when
        underTest.getCategoryCampaigns();

        // then
        expect(ecommerceRows).toBe(1);
        expect(financialRows).toBe(1);
        expect(othersRows).toBe(1);
        expect(underTest.ecommerceBrands).toEqual(ecommerceBrandsSorted);
        expect(underTest.financialBrands).toEqual(financialBrandsSorted);
        expect(underTest.othersBrands).toEqual(othersBrands);
        expect(underTest.initScript).toHaveBeenCalledWith(ecommerceRows, financialRows, othersRows);
    });

    it('Method getCategoryCampaigns SHOULD set correct brands and call method getBrandData WHEN ecommerceBrands have only one brand', () => {
        //given
        underTest.siteId = '1';
        underTest.shouldBeRows = 2;
        underTest.limitToBreakRows = 10;
        underTest.defaultRows = 1;
        const brand1 = {id: '1', name: 'brand1', imageUrl: 'imageUrl1'};
        const brand2 = {id: '2', name: 'brand2', imageUrl: 'imageUrl2'};
        const brand3 = {id: '3', name: 'brand3', imageUrl: 'imageUrl3'};
        const ecommerceBrands = [brand1];
        underTest.ecommerceBrands = ecommerceBrands;
        const ecommerceBrandsSorted = [brand1];
        const financialBrands = [brand2, brand1, brand3];
        const financialBrandsSorted = [brand1, brand2, brand3];
        const othersBrands = [brand3, brand1];
        const brandMap = {'E-Commerce': ecommerceBrands, 'Financial': financialBrands, 'Others': othersBrands};
        let ecommerceRows = 1, financialRows = 1, othersRows = 1;
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue('1');
        spyOn(mockCampaignService, 'getCampaignsAvailableForInfluencer').and.returnValue(of(brandMap));
        spyOn(underTest, 'initScript').withArgs(1, 1, 1).and.stub();
        spyOn(underTest, 'getBrandData').withArgs(CategoryTypeValue.ecommerce, underTest.ecommerceBrands[0].name).and.stub();

        // when
        underTest.getCategoryCampaigns();

        // then
        expect(ecommerceRows).toBe(1);
        expect(financialRows).toBe(1);
        expect(othersRows).toBe(1);
        expect(underTest.ecommerceBrands).toEqual(ecommerceBrandsSorted);
        expect(underTest.financialBrands).toEqual(financialBrandsSorted);
        expect(underTest.othersBrands).toEqual(othersBrands);
        expect(underTest.getBrandData).toHaveBeenCalledWith(CategoryTypeValue.ecommerce, underTest.ecommerceBrands[0].name);
        expect(underTest.initScript).toHaveBeenCalledWith(ecommerceRows, financialRows, othersRows);
    });

    it('Method getBrandData SHOULD set correct brands and creatives and currentBrandImageUrl WHEN API call is successful and currentCategoryName is e-commerce', () => {
        const brand: Brand = new Brand();
        brand.name = ('Books');
        brand.imageUrl = 'imageUrl';
        const brands = [brand];
        const categoryDetails = { 'E-Commerce': brands }
        const creative: CreativeDetails = new CreativeDetails();
        const creatives = [creative];
        const brandDetails: BrandDetails = { 'brandName': 'NaiinBooks', 'creatives': creatives }
        const brandsDetails = [brandDetails];

        spyOn(mockCampaignService, 'getCampaignsAvailableForInfluencer').and.returnValue(of(categoryDetails));
        spyOn(mockCreativeService, 'findCreatives').and.returnValue(of(brandsDetails));
        spyOn(underTest, 'showLoader').and.stub();
        const expectedBrands = brands;
        const expectedCreatives = creatives;

        // when
        underTest.getBrandData('e-commerce', 'Books');

        // then
        expect(expectedBrands).toEqual(brands);
        expect(expectedCreatives).toEqual(creatives);
        expect(underTest.theFirstEcommerceCampaigns).toEqual(creatives);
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
        expect(mockRouter.navigate).toHaveBeenCalledWith(['dashboard', 'e-commerce', 'brand-details'], Object({queryParams: Object({brand: 'AXA%28Cancer%2dInsurance%2dOnline%26%5B%5D%3D%2B%2d%2e%2a%5E%25%24pattern%23%40%21%29'})}));
    });

    it('Method redirectTo SHOULD set cache data and navigate to brands of ecommerce category WHEN called', () => {
        // given
        const id = 'id';
        const scrollY = 150;
        spyOn(underTest, 'getScrollY').and.returnValue(scrollY);
        const creatives = underTest.theFirstEcommerceCampaigns = [new CreativeDetails()];
        underTest.ecommerceBrands = [new Brand()];
        spyOn(mockCacheService, 'set').and.stub();
        const searchCacheData: BrandCacheData = new BrandCacheData(creatives, underTest.ecommerceBrands);
        const scrollCacheData: ScrollCacheData = new ScrollCacheData(searchCacheData, scrollY);

        // when
        underTest.redirectTo(id, creatives, underTest.ecommerceBrands);

        // then
        expect(mockCacheService.set).toHaveBeenCalledWith('brand', scrollCacheData);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/details/', id]);
    });

    it('Method openNotificationDialog SHOULD set correct data and open dialog WHEN have notifications', () => {
        // given
        underTest.openModalEvent = true;
        const notification = createNotification(1, notificationStyle.carousel_popup_every_time, 'description', notificationType.event, false);
        const notification2 = createNotification(1, notificationStyle.carousel_popup_onece, 'description', notificationType.event, false);
        const popupNotifications = [notification, notification2];
        spyOn(mockLocalStorageService, 'getBooleanItem').and.returnValue(true);
        spyOn(mockNotificationService, "listNotifications").and.returnValue(of(popupNotifications));

        // given
        underTest.openNotificationDialog();

        // then
        expect(mockNotificationService.listNotifications).toHaveBeenCalled();
        expect(underTest.popUpNotifications).toEqual(popupNotifications);
        expect(underTest.openModalEvent).toBeTruthy();
    });

    function initInPageLink(aes256Secret: string) {
        return `https://inpage.es/autologin.php?secret=${aes256Secret}`;
    }

    function createNotifications(isViewed: boolean): Notification[] {
        const notification1 = createNotification(1,
            notificationStyle.popup_every_time,
            'description 1',
            notificationType.event,
            isViewed);

        const notification2 = createNotification(2,
            notificationStyle.default_style,
            'description 2',
            notificationType.event,
            isViewed);

        return [notification1, notification2];
    }

    function createNotification(id: number,
                                style: string,
                                description: string,
                                type: string,
                                isViewed: boolean) {
        const notification = new Notification();
        notification.style = style;
        notification.id = id;
        notification.description = description;
        notification.type = type;
        notification.isViewed = isViewed;

        return notification;
    }
});
