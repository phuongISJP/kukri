import { TestBed, inject } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { ActivatedRoute, Router, Params } from '@angular/router';
import { Location } from '@angular/common';
import { 
    ProductComponent,
    ProductService,
    CampaignService,
    ProductDetails,
    RewardDetails,
    SiteService,
    ShorterUrlService
} from '../../../app';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { doesNotReject } from 'assert';

class MockLocation {
    back(): void { }
};

class MockRouter {
    navigate(): void { }
};

class MockProductService {
    findProductDetails(): Observable<ProductDetails> { return null };
};

class MockCampaignService {
    applyCampaigns(): Observable<boolean> { return null };
};

class MockActivatedRoute {
    params: Observable<Params> = null;
};
class MockResponse {
    productDetails: ProductDetails;
    constructor( productDetails: ProductDetails ) {
        this.productDetails = productDetails;
    }
};

class MockSiteService {
    getCurrentSiteId(): string { return null };
};

class MockNgNavigatorShareService {
    canShare(): boolean {return false};
    share(): Promise<ProductDetails> {
        return new Promise(() => {});
    }
};

class MockShorterUrlService {
    findShorterUrl(): Observable<string> { return null };
};

describe( 'ProductComponent', () => {
    let underTest: ProductComponent;
    const mockLocation = new MockLocation();
    let mockRouter = new MockRouter();
    let mockActivatedRoute = new MockActivatedRoute();
    const mockProductService = new MockProductService();
    const mockCampaignService = new MockCampaignService();
    const mockSiteService = new MockSiteService();
    const mockNgNavigatorShareService = new MockNgNavigatorShareService();
    const mockShorterUrlService = new MockShorterUrlService();
    beforeEach(() => {
        mockActivatedRoute = {
            'params': Observable.from( [{ 'productId': '1' }] )
        };
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
        };

        TestBed.configureTestingModule( {
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: Location, useValue: mockLocation },
                { provide: ProductService, useValue: mockProductService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: Router, useValue: mockRouter },
                { provide: SiteService, useValue: mockSiteService },
                { provide: NgNavigatorShareService, useValue: mockNgNavigatorShareService },
                { provide: ShorterUrlService, useValue: mockShorterUrlService }
            ]
        });
    });

    beforeEach( inject( [ActivatedRoute, Location, ProductService, CampaignService, Router, SiteService, NgNavigatorShareService, ShorterUrlService],
        ( route: ActivatedRoute,
            location: Location,
            productService: ProductService,
            campaignService: CampaignService,
            router: Router,
            siteService: SiteService,
            ngNavigatorShareService: NgNavigatorShareService,
            shorterUrlService: ShorterUrlService) => {
            underTest = new ProductComponent( route, location, productService, campaignService, router, siteService, ngNavigatorShareService, shorterUrlService );
        }) );

    it( 'Method ngOnInit SHOULD set correct product details WHEN API call is successful', () => {
        // given
        const expectedProductDetails = initProductDetails();
        const reward = new RewardDetails();
        reward.rank = 5;
        reward.price = 250;
        reward.rate = 0.01;
        reward.customerType = 'new';
        expectedProductDetails.rewards = [reward];

        const expectedResponse = new MockResponse( expectedProductDetails );
        const siteId = 2;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        spyOn( mockProductService, 'findProductDetails' ).and.returnValue( Observable.of( expectedProductDetails ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.productDetails ).toEqual( expectedProductDetails );
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
    });

    it( 'Method close SHOULD close the window WHEN called', () => {
        // given
        spyOn( window, 'close' );

        // when
        underTest.close();

        // then
        expect( window.close ).toHaveBeenCalled();
    });

    it( 'Method navigatePageNotFound SHOULD navigate to page not found WHEN called', () => {
        // given

        // when
        underTest.navigatePageNotFound();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard/404']);
    });

    it( 'Method applyCampaign SHOULD call hideLoader and set isAffiliated to true WHEN API call is successful', () => {
        // given
        const productDetails = initProductDetails();
        underTest.productDetails = productDetails;
        spyOn( mockCampaignService, 'applyCampaigns' ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( window, 'open' );

        // when
        underTest.applyCampaign(url => { });

        // then
        expect( underTest.showLoader ).toHaveBeenCalledWith();
        expect( underTest.hideLoader ).toHaveBeenCalledWith();
        expect( underTest.productDetails.isAffiliated ).toEqual(true);
    });

    it( 'Method shareToEarn SHOULD call applyCampaign and share landing page WHEN campaign is not affiliated', () => {
        // given
        const productDetails = initProductDetails();
        underTest.productDetails = productDetails;
        const siteId = '2';
        underTest.siteId = siteId;
        spyOn( mockCampaignService, 'applyCampaigns' ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, 'applyCampaign' ).and.stub();
        spyOn( window, 'open' );

        // when
        underTest.shareToEarn();

        // then
        expect( underTest.applyCampaign ).toHaveBeenCalled();
    });

    it( 'Method buyToEarn SHOULD not call API and navigate to landing page WHEN campaign is already affiliated', () => {
        // given
        const productDetails = initProductDetails();
        productDetails.isAffiliated = true;
        underTest.productDetails = productDetails;
        spyOn( mockCampaignService, 'applyCampaigns' ).and.returnValue( Observable.of( true ) );
        spyOn( window, 'open' );

        // when
        underTest.buyToEarn();

        // then
        expect( mockCampaignService.applyCampaigns ).not.toHaveBeenCalledWith();
        expect( window.open ).toHaveBeenCalledWith( productDetails.landingUrl );
    });

    it( 'Method buyToEarn SHOULD call API WHEN campaign is not affiliated', () => {
        // given
        const productDetails = initProductDetails();
        underTest.productDetails = productDetails;
        spyOn( mockCampaignService, 'applyCampaigns' ).and.returnValue( Observable.of( true ) );
        spyOn( window, 'open' );
        spyOn( underTest, 'applyCampaign' ).and.stub();

        // when
        underTest.buyToEarn();

        // then
        expect( underTest.applyCampaign ).toHaveBeenCalled();
    });

    it( 'Method openProductLandingUrl SHOULD navigate to landing page WHEN called', () => {
        // given
        const productLandingUrl = 'http://lazada.vn';
        spyOn( window, 'open' );

        // when
        underTest.openProductLandingUrl(productLandingUrl);

        // then
        expect( window.open ).toHaveBeenCalledWith( productLandingUrl );
    });

    it( 'Method share SHOULD call service correctly WHEN called', () => {
        // given
        spyOn( mockNgNavigatorShareService, 'share' ).and.returnValue( Promise.resolve("UNKNOWN") );
        const file = new File([], 'image.jpg', {type: 'image/jpeg'});

        // when
        underTest.share('shorterUrl', [file]);

        // then
        expect(mockNgNavigatorShareService.share).toHaveBeenCalledWith({
            title: '',
            url: 'shorterUrl',
            files: [file]
        });
    });

    it( 'Method processShareUrl SHOULD share url and file WHEN product is creative', (done) => {
        // given
        underTest.productDetails = initProductDetails();
        const expectedShorterUrl: string = 'shorterUrl';
        spyOn( mockShorterUrlService, 'findShorterUrl' ).and.returnValue( Observable.of(expectedShorterUrl) );
        spyOn( underTest, 'share' ).and.stub;
        spyOn( underTest, 'isCreative' ).and.returnValue( true );
        let spy = spyOn( underTest, 'getImage' ).and.returnValue( Promise.resolve("UNKNOWN") )

        // when
        underTest.processShareUrl();

        // then
        spy.calls.mostRecent().returnValue.then(() => {
            expect( underTest.share ).toHaveBeenCalled();
            done();
        });
    });

    it( 'Method processShareUrl SHOULD share url WHEN product is not creative', () => {
        // given
        underTest.productDetails = initProductDetails();
        const expectedShorterUrl: string = 'shorterUrl';
        spyOn( mockShorterUrlService, 'findShorterUrl' ).and.returnValue( Observable.of(expectedShorterUrl) );
        spyOn( underTest, 'share' ).and.stub;
        spyOn( underTest, 'isCreative' ).and.returnValue( false );

        // when
        underTest.processShareUrl();

        // then
        expect( underTest.share ).toHaveBeenCalledWith( expectedShorterUrl, [] );
    });

    it( 'Method isCreative SHOULD return false WHEN price is not zero', () => {
        // given
        underTest.productDetails = initProductDetails();

        // when
        const actual = underTest.isCreative();

        // then
        expect( actual ).toBeFalsy();
    });

    it( 'Method isCreative SHOULD return true WHEN price is zero', () => {
        // given
        underTest.productDetails = initProductDetails();
        underTest.productDetails.price = 0;

        // when
        const actual = underTest.isCreative();

        // then
        expect( actual ).toBeTruthy();
    });

    function initProductDetails(): ProductDetails {
        const expectedProductDetails = new ProductDetails();
        expectedProductDetails.id = 'product SKU';
        expectedProductDetails.name = 'IPad Pro 11';
        expectedProductDetails.description = 'This is Ipad Pro 11';
        expectedProductDetails.countryCode = 'ID';
        expectedProductDetails.imageUrl = 'https://en.wikipedia.org/wiki/Google#/media/File:Google_2015_logo.svg';
        expectedProductDetails.landingUrl = 'http://lazada.vn';
        expectedProductDetails.price = 25000;
        expectedProductDetails.discountedPrice = 23000;
        expectedProductDetails.categoryId = 'category';
        expectedProductDetails.campaignId = 1;
        expectedProductDetails.clickUrl = 'https://click.st-tracker-id.asean-accesstrade.net/adv.php?rk=0001vb000002';
        const reward = new RewardDetails();
        reward.rank = 5;
        reward.price = 250;
        reward.rate = 0.01;
        reward.customerType = 'new';
        expectedProductDetails.rewards = [reward];
        expectedProductDetails.isAffiliated = false;
        return expectedProductDetails;
    }
});
