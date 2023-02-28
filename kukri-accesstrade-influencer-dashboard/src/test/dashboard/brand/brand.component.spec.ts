import { TestBed, inject } from '@angular/core/testing';
import { ActivatedRoute, Router, Params } from '@angular/router';
import { Location } from '@angular/common';
import {
    BrandComponent,
    CampaignService,
    CreativeService,
    CacheService,
    Brand,
    ScrollCacheData,
    BrandCacheData
} from '../../../app';
import { Observable } from 'rxjs';
import { PublisherAccountService, SiteService } from '../../../app/shared/services';
import { BrandDetails, CreativeDetails } from 'src/app/shared/models/creative';
import { MatDialog } from '@angular/material/dialog';
export class MockLocation {
    back(): void { }
};

export class MockRouter {
    navigate(...params : any): void { };
    navigateByUrl(): void {};
};

class MockActivatedRoute {
    params: Observable<Params> = null;
    queryParams: Observable<Params> = null;
};

class MockCampaignService {
    getCampaignsAvailableForInfluencer(): Observable<any> { return null; }
    isAffiliated(...params): Observable<any> { return null; }
    applyCampaigns(...params): Observable<any> { return null; }
}

class MockCreativeService {
    findCreatives(): Observable<any> { return null; }
}

class MockSiteService {
    getCurrentSiteId(): string { return null; };
};

class MockCacheService {
    set(key: string, value: any): void {};
    pop(key: string): any { return null };
    has(key: string): boolean { return false };
}

class MockPublisherAccountService {
    generateSingleSignOnKey(): Observable<string> { return null };
};

class MockDialog {
    open(): void {};
}

describe('BrandComponent', () => {
    let underTest: BrandComponent;
    const mockLocation: MockLocation = new MockLocation();
    let mockRouter: MockRouter = new MockRouter();
    let mockActivatedRoute: MockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService: MockCampaignService = new MockCampaignService();
    const mockCreativeService: MockCreativeService = new MockCreativeService();
    const mockSiteService = new MockSiteService();
    const mockCacheService = new MockCacheService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockDialog = new MockDialog();

    beforeEach(() => {
        mockActivatedRoute = {
            'params': Observable.from([{ 'categoryName': 'e-commerce' }]),
            'queryParams': Observable.from([{ 'brand': 'NaiinBooks', 'keyword': 'test' }])
        };

        mockRouter = {
            navigate: jasmine.createSpy('navigate'),
            navigateByUrl: jasmine.createSpy('navigateByUrl'),
        };

        TestBed.configureTestingModule({
            providers: [
                { provide: Location, useValue: mockLocation },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: SiteService, useValue: mockSiteService },
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: CacheService, useValue: mockCacheService},
                { provide: PublisherAccountService, useValue: mockPublisherAccountService},
            ]
        });
    });

    beforeEach(inject([Location, Router, ActivatedRoute, SiteService, CreativeService, CampaignService, CacheService, PublisherAccountService],
        (location: Location, router: Router, route: ActivatedRoute, siteService: SiteService,
            creativeService: CreativeService, campaignService: CampaignService, cacheService: CacheService, publisherAccountService: PublisherAccountService, dialog: MatDialog) => {
            underTest = new BrandComponent(location, router, route, siteService,
                creativeService, campaignService, cacheService, publisherAccountService);
        }));

    it('Method getBrandData SHOULD set correct brands and creatives and currentBrandImageUrl WHEN API call is successful and currentCategoryName is e-commerce', () => {
        const brand: Brand = new Brand();
        brand.name = ('NaiinBooks');
        brand.imageUrl = 'abc';
        const brands = [brand];
        const categoryDetails = { 'E-Commerce': brands }
        const creative: CreativeDetails = new CreativeDetails();
        const creatives = [creative];
        const brandDetails: BrandDetails = { 'brandName': 'NaiinBooks', 'creatives': creatives }
        const brandsDetails = [brandDetails];
        underTest.currentCategoryName = 'e-commerce';

        spyOn(mockCampaignService, 'getCampaignsAvailableForInfluencer').and.returnValue(Observable.of(categoryDetails));
        spyOn(mockCreativeService, 'findCreatives').and.returnValue(Observable.of(brandsDetails));
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'setBrandData').and.stub();
        const expectedBrands = brands;
        const expectedCreatives = creatives;

        // when
        underTest.getBrandData();

        // then
        expect(expectedBrands).toEqual(underTest.brands);
        expect(expectedCreatives).toEqual(underTest.creatives);
        expect(underTest.setBrandData).toHaveBeenCalled();
        expect(underTest.showLoader).toHaveBeenCalled();
    });

    it('Method getBrandData SHOULD set correct brands and creatives and currentBrandImageUrl WHEN API call is successful and currentCategoryName is financial', () => {
        const brand: Brand = new Brand();
        brand.name = ('NaiinBooks');
        brand.imageUrl = 'abc';
        const brands = [brand];
        const categoryDetails = { 'Financial': brands }
        const creative: CreativeDetails = new CreativeDetails();
        const creatives = [creative];
        const brandDetails: BrandDetails = { 'brandName': 'NaiinBooks', 'creatives': creatives }
        const brandsDetails = [brandDetails];
        underTest.currentCategoryName = 'financial';

        spyOn(mockCampaignService, 'getCampaignsAvailableForInfluencer').and.returnValue(Observable.of(categoryDetails));
        spyOn(mockCreativeService, 'findCreatives').and.returnValue(Observable.of(brandsDetails));
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'setBrandData').and.stub();
        const expectedBrands = brands;
        const expectedCreatives = creatives;

        // when
        underTest.getBrandData();

        // then
        expect(expectedBrands).toEqual(underTest.brands);
        expect(expectedCreatives).toEqual(underTest.creatives);
        expect(underTest.setBrandData).toHaveBeenCalled();
        expect(underTest.showLoader).toHaveBeenCalled();
    });

    it('Method getBrandData SHOULD set correct brands and creatives and currentBrandImageUrl WHEN API call is successful and currentCategoryName is others', () => {
        const brand: Brand = new Brand();
        brand.name = ('NaiinBooks');
        brand.imageUrl = 'abc';
        const brands = [brand];
        const categoryDetails = { 'Others': brands }
        const creative: CreativeDetails = new CreativeDetails();
        const creatives = [creative];
        const brandDetails: BrandDetails = { 'brandName': 'NaiinBooks', 'creatives': creatives }
        const brandsDetails = [brandDetails];
        underTest.currentCategoryName = 'others';

        spyOn(mockCampaignService, 'getCampaignsAvailableForInfluencer').and.returnValue(Observable.of(categoryDetails));
        spyOn(mockCreativeService, 'findCreatives').and.returnValue(Observable.of(brandsDetails));
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'setBrandData').and.stub();
        const expectedBrands = brands;
        const expectedCreatives = creatives;

        // when
        underTest.getBrandData();

        // then
        expect(expectedBrands).toEqual(underTest.brands);
        expect(expectedCreatives).toEqual(underTest.creatives);
        expect(underTest.setBrandData).toHaveBeenCalled();
        expect(underTest.showLoader).toHaveBeenCalled();
    });

    it('Method getBranData SHOULD set empty creatives WHEN API call is successful', () => {
        //given
        const brand: Brand = new Brand();
        brand.name = ('NaiinBooks');
        brand.imageUrl = 'abc';
        const brands = [brand];
        const categoryDetails = { 'E-Commerce': brands }
        const brandDetails: BrandDetails = new BrandDetails();
        brandDetails.creatives = [];
        const brandsDetails = [brandDetails];
        underTest.currentCategoryName = 'e-commerce';

        spyOn(mockCampaignService, 'getCampaignsAvailableForInfluencer').and.returnValue(Observable.of(categoryDetails));
        spyOn(mockCreativeService, 'findCreatives').and.returnValue(Observable.of(brandsDetails));
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'setBrandData').and.stub();
        const expectedBrands = brands;
        const expectedCreatives = [];

        // when
        underTest.getBrandData();

        // then
        expect(expectedBrands).toEqual(underTest.brands);
        expect(expectedCreatives).toEqual(underTest.creatives);
        expect(underTest.setBrandData).toHaveBeenCalled();
        expect(underTest.showLoader).toHaveBeenCalled();
    });

    it('Method setCurrentCategoryNameFromPathParams SHOULD set correct currentCategoryName WHEN call', () => {
        //given
        const expected = 'e-commerce';

        // when
        underTest.setCurrentCategoryNameFromPathParams();

        // then
        expect(expected).toEqual(underTest.currentCategoryName);
    });

    it( 'Method switchBrand SHOULD navigate correct url WHEN called', () => {
        // given
        underTest.currentCategoryName = "Financial";

        // when
        underTest.switchBrand('BigC');

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith([ 'dashboard', 'Financial', 'brand-details' ], Object({ queryParams: Object({ brand: 'BigC' }), replaceUrl: true }));
    });

    it( 'Method getCacheBrandData SHOULD set correct data WHEN called', () => {
        // given
        const creatives: CreativeDetails[] = [new CreativeDetails()];
        const brands: Brand[] = [new Brand()];
        const data = new BrandCacheData(creatives, brands);
        const scrollY = 100;
        const scrollCacheData = new ScrollCacheData(data, scrollY);
        spyOn(mockCacheService, 'pop').and.returnValue(scrollCacheData);
        spyOn(underTest, 'setBrandData').and.stub();
        spyOn(underTest, 'scrollTo').and.stub();

        // when
        underTest.getCacheBrandData();

        // then
        expect(underTest.brands).toBe(brands);
        expect(underTest.creatives).toBe(creatives);
        expect(underTest.setBrandData).toHaveBeenCalled();
        expect(underTest.scrollTo).toHaveBeenCalledWith(scrollY);
    });

    it( 'Method getData SHOULD call cache data method WHEN brand has cache', () => {
        // given
        spyOn(mockCacheService, 'has').and.returnValue(true);
        spyOn(underTest, 'getCacheBrandData').and.stub();
        spyOn(underTest, 'getBrandData').and.stub();

        // when
        underTest.getData();

        // then
        expect(underTest.getCacheBrandData).toHaveBeenCalled();
        expect(underTest.getBrandData).not.toHaveBeenCalled();
    });

    it( 'Method getData SHOULD call get data method WHEN brand has not cache', () => {
        // given
        spyOn(mockCacheService, 'has').and.returnValue(false);
        spyOn(underTest, 'getCacheBrandData').and.stub();
        spyOn(underTest, 'getBrandData').and.stub();

        // when
        underTest.getData();

        // then
        expect(underTest.getCacheBrandData).not.toHaveBeenCalled();
        expect(underTest.getBrandData).toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD call getData method WHEN called', () => {
        // given
        const siteId = '10';
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(siteId);
        spyOn(underTest, 'setCurrentCategoryNameFromPathParams').and.stub();
        spyOn(underTest, 'getData').and.stub();
        spyOn(underTest, 'getInPageLink').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.siteId).toBe(siteId);
        expect(underTest.currentBrandName).toEqual('NaiinBooks');
        expect(underTest.searchedKeyword).toEqual('test');
        expect(underTest.getInPageLink).toHaveBeenCalled();
    });

    it( 'Method redirectTo SHOULD set cache data and navigate correct uri WHEN called', () => {
        // given
        const id = 'id';
        const scrollY = 150;
        spyOn(underTest, 'getScrollY').and.returnValue(scrollY);
        const brands = [new Brand()];
        underTest.brands = brands;
        const creatives = [new CreativeDetails()];
        underTest.creatives = creatives;
        spyOn(mockCacheService, 'set').and.stub();
        const searchCacheData: BrandCacheData = new BrandCacheData(creatives, brands);
        const scrollCacheData: ScrollCacheData = new ScrollCacheData(searchCacheData, scrollY);

        // when
        underTest.redirectTo(id);

        // then
        expect(mockCacheService.set).toHaveBeenCalledWith('brand', scrollCacheData);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/details/', id]);
    });

    it( 'Method getInPageLink SHOULD set inPage link WHEN called', () => {
        // given
        const expectedAes256Secret = 'elaPvlF8F5UGvsg+xeJXX3WTrOmJ+IZYwwg0rg8fePN8KgkyBSUnG90/dRHat7IckJnD1Uk+uYppgIW/3ZmrTflUT/+W3OpkiMJ5EorK418=';
        spyOn(mockPublisherAccountService, 'generateSingleSignOnKey').and.returnValue(Observable.of(expectedAes256Secret));
        const expectedInPageLink = initInPageLink(expectedAes256Secret);

        // when
        underTest.getInPageLink();

        // then
        expect(underTest.inpageLink).toEqual(expectedInPageLink);
    });

    it( 'Method generateAffiliation SHOULD not call create affiliation WHEN API call is successful and return affiliated', () => {
        //given
        const siteId = "1";
        underTest.siteId = siteId;
        underTest.currentBrandId = "10";
        const isAffiliated = true;
        const applyCampaignsResponse = true;

        spyOn( mockCampaignService, 'isAffiliated' ).and.returnValue( Observable.of( isAffiliated ) );
        spyOn( mockCampaignService, 'applyCampaigns' ).and.returnValue( Observable.of( applyCampaignsResponse ) );
        spyOn(underTest, 'hideLoader').and.stub();

        // when
        underTest.generateAffiliation();

        // then
        expect( mockCampaignService.isAffiliated ).toHaveBeenCalledWith( 10, 1 );
        expect( mockCampaignService.applyCampaigns ).not.toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
    });

    it( 'Method generateAffiliation SHOULD create affiliation WHEN API call is successful and return not affiliated', () => {
        //given
        const siteId = "1";
        underTest.siteId = siteId;
        underTest.currentBrandId = "10";
        const isAffiliated = false;
        const applyCampaignsResponse = true;

        spyOn( mockCampaignService, 'isAffiliated' ).and.returnValue( Observable.of( isAffiliated ) );
        spyOn( mockCampaignService, 'applyCampaigns' ).and.returnValue( Observable.of( applyCampaignsResponse ) );
        spyOn(underTest, 'hideLoader').and.stub();

        // when
        underTest.generateAffiliation();

        // then
        expect( mockCampaignService.isAffiliated ).toHaveBeenCalledWith( 10,  1 );
        expect( mockCampaignService.applyCampaigns ).toHaveBeenCalledWith( siteId, [10] );
        expect( underTest.hideLoader ).toHaveBeenCalled();
    });

    function initInPageLink(aes256Secret: string) {
        return `https://inpage.es/autologin.php?secret=${aes256Secret}`;
    }
});
