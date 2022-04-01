import { TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { Observable } from 'rxjs';
import { ActivatedRoute, Router, Params } from '@angular/router';
import { Location } from '@angular/common';
import {
    ProductComponent,
    ProductService,
    CampaignService,
    ProductDetails,
    RewardDetails,
    ShorterUrlService,
    Site,
    SiteService,
    socialMediaType
} from '../../../app';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { FileService } from "../../../app/shared/services/common/file.service";
import { stringify } from 'querystring';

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
    getCampaignDetails( siteId: number, campaignId: number ): Observable<any> { return null };
};

class MockActivatedRoute {
    params: Observable<Params> = null;
};

class MockSiteService {
    getCurrentSiteId(): string { return null };
    listSites(): Site[] { return null };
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

class MockFileService {
    downloadImageFileFromBase64Data( base64EncodedImage, fileName, fileExtension ): void { };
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
    const mockFileService = new MockFileService();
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
                { provide: ShorterUrlService, useValue: mockShorterUrlService },
                { provide: FileService, useValue: mockFileService }
            ]
        });
    });

    beforeEach( inject( [ActivatedRoute, Location, ProductService, CampaignService, Router, SiteService, NgNavigatorShareService, ShorterUrlService, FileService],
        ( route: ActivatedRoute,
            location: Location,
            productService: ProductService,
            campaignService: CampaignService,
            router: Router,
            siteService: SiteService,
            ngNavigatorShareService: NgNavigatorShareService,
            shorterUrlService: ShorterUrlService,
            fileService: FileService ) => {
            underTest = new ProductComponent( route, location, productService, campaignService, router, siteService, ngNavigatorShareService, shorterUrlService, fileService);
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
        expectedProductDetails.isAffiliated = true;

        const siteId = 2;
        const expectedSites = [new Site()];
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        spyOn( underTest, 'findSites' ).and.stub();
        spyOn( mockProductService, 'findProductDetails' ).and.returnValue( Observable.of( expectedProductDetails ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( underTest, 'applyCampaign' ).and.stub();
        spyOn( underTest, 'isECommerce' ).and.stub();

        const expectedShortedUrl = "shortedUrl";
        spyOn( mockShorterUrlService, 'findShorterUrl' ).and.returnValue( Observable.of( expectedShortedUrl ) );

        const campaign = { 'campaign' : 'campaign' };
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.of( campaign ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.productDetails ).toEqual( expectedProductDetails );
        expect( mockShorterUrlService.findShorterUrl ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( underTest.shortedUrl ).toBe( expectedShortedUrl );
        expect( underTest.applyCampaign ).not.toHaveBeenCalled();
        expect( underTest.isECommerce ).toHaveBeenCalledWith( campaign );
    });

    it( 'Method ngOnInit SHOULD set correct product details and call applyCampaign WHEN API call is successful', () => {
        // given
        const expectedProductDetails = initProductDetails();
        const reward = new RewardDetails();
        reward.rank = 5;
        reward.price = 250;
        reward.rate = 0.01;
        reward.customerType = 'new';
        expectedProductDetails.rewards = [reward];
        expectedProductDetails.isAffiliated = false;

        const siteId = 2;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        spyOn( mockProductService, 'findProductDetails' ).and.returnValue( Observable.of( expectedProductDetails ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( mockCampaignService, 'applyCampaigns' ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, 'applyCampaign' ).and.callThrough();

        const expectedShortedUrl = "shortedUrl";
        spyOn( mockShorterUrlService, 'findShorterUrl' ).and.returnValue( Observable.of( expectedShortedUrl ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.productDetails ).toEqual( expectedProductDetails );
        expect( mockShorterUrlService.findShorterUrl ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( underTest.applyCampaign ).toHaveBeenCalled();
        expect(underTest.shortedUrl).toBe(expectedShortedUrl);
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

    it( 'Method processShareUrl SHOULD share url WHEN product is creative', () => {
        // given
        underTest.productDetails = initProductDetails();
        const expectedUrl: string = underTest.productDetails.landingUrl;
        spyOn( mockShorterUrlService, 'findShorterUrl' ).and.returnValue( Observable.of(expectedUrl) );
        spyOn( underTest, 'share' ).and.stub();
        spyOn( underTest, 'isCreative' ).and.returnValue( true );

        // when
        underTest.processShareUrl();

        // then
        expect( underTest.share ).toHaveBeenCalledWith(expectedUrl, []);
    });

    it( 'Method processShareUrl SHOULD share url WHEN product is not creative', () => {
        // given
        underTest.productDetails = initProductDetails();
        underTest.shortedUrl = 'shorterUrl';
        spyOn( underTest, 'share' ).and.stub();
        spyOn( underTest, 'isCreative' ).and.returnValue( false );

        // when
        underTest.processShareUrl();

        // then
        expect( underTest.share ).toHaveBeenCalledWith( underTest.shortedUrl, [] );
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

    it( 'Method downloadImage SHOULD not call downloadImageFileFromBase64Data WHEN base64EncodedImage is null', () => {
        // given
        underTest.productDetails = initProductDetails();
        spyOn( mockFileService, 'downloadImageFileFromBase64Data' ).and.stub();

        // when
        underTest.downloadImage( );

        // then
        expect( mockFileService.downloadImageFileFromBase64Data ).not.toHaveBeenCalled();
    });

    it( 'Method downloadImage SHOULD call downloadImageFileFromBase64Data WHEN base64EncodedImage is not null', () => {
        // given
        underTest.productDetails = initProductDetails();
        underTest.productDetails.id = "123";
        underTest.productDetails.imageUrl = "https://google.com/image.png";
        underTest.productDetails.base64EncodedImage = 'base64EncodedImage';
        let expectedFileName = "image-123";
        let expectedFileExtension = "png";
        spyOn( mockFileService, 'downloadImageFileFromBase64Data' ).and.stub();

        // when
        underTest.downloadImage( );

        // then
        expect( mockFileService.downloadImageFileFromBase64Data ).toHaveBeenCalledWith( 'base64EncodedImage', expectedFileName, expectedFileExtension );
    });

    it( 'Method downloadImage SHOULD call downloadImageFileFromBase64Data with correct extension WHEN base64EncodedImage is not null and the file extension get from file name is not available', () => {
        // given
        underTest.productDetails = initProductDetails();
        underTest.productDetails.id = "123";
        underTest.productDetails.imageUrl = "https://google.com/123123123";
        underTest.productDetails.base64EncodedImage = 'base64EncodedImage';
        let expectedFileName = "image-123";
        let expectedFileExtension = "jpg";
        spyOn( mockFileService, 'downloadImageFileFromBase64Data' ).and.stub();

        // when
        underTest.downloadImage( );

        // then
        expect( mockFileService.downloadImageFileFromBase64Data ).toHaveBeenCalledWith( 'base64EncodedImage', expectedFileName, expectedFileExtension );
    });

    it( 'Method showSuccessMessage SHOULD set correct values WHEN called', () => {
        // given
        const message = 'คัดลอกลิงก์สำเร็จแล้ว';

        // when
        underTest.showSuccessMessage( message );

        // then
        expect( message ).toBe( underTest.successMessage );
        expect( underTest.canShowSuccessMessage ).toBeTruthy();
    });

    it( 'Method findSites SHOULD call set site method WHEN called', fakeAsync(() => {
        // given
        const expectedSites = [ new Site() ];
        spyOn( underTest, 'setSite' ).and.stub();
        spyOn( mockSiteService, 'listSites' ).and.returnValue( Observable.of( expectedSites ) );

        // when
        underTest.findSites();
        tick(50);

        // then
        expect( underTest.setSite ).toHaveBeenCalledWith( expectedSites );
    }));

    it( 'Method findSites SHOULD correct site data WHEN called', () => {
        // given
        underTest.siteId = "12";
        let site1: Site = createSite(68390, "test2", "url2", socialMediaType.facebook);
        let site2: Site = createSite(68391, "test1", "url1", socialMediaType.facebook);
        let site3: Site = createSite(12, "test3", "url3", socialMediaType.other);
        let site4: Site = createSite(68392, "test4", "url4", socialMediaType.youtube);
        const sites = [ site1, site2, site3, site4 ];
        let expectedSites: Map<string, Site[]> = new Map();
        expectedSites.set( socialMediaType.facebook, [ site2, site1 ] );
        expectedSites.set( socialMediaType.youtube, [ site4 ] );
        expectedSites.set( socialMediaType.other, [ site3 ] );

        // when
        underTest.setSite( sites );

        // then
        expect( underTest.selectedSite ).toBe( site3 );
        expect( underTest.sites ).toEqual( expectedSites );
    });

    function createSite(id: number, name: string, url: string, socialMediaType: string): Site {
        let site: Site = new Site();
        site.id = id;
        site.name = name;
        site.url = url;
        site.socialMediaType = socialMediaType;
        return site;
    }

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
        expectedProductDetails.brandName = 'Lazada';
        return expectedProductDetails;
    }
});
