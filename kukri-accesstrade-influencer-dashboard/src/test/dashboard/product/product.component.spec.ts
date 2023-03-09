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
    Campaign,
    selfConversion
} from '../../../app';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { FileService } from "../../../app/shared/services/common/file.service";

class MockLocation {
    back(): void { }
};

class MockRouter {
    navigate(...params : any): void { }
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
    getCurrentSiteId(): number { return null };
    listSites(): Site[] { return null };
};

class MockNgNavigatorShareService {
    canShare(): boolean {return false};
    share(...params : any): Promise<any> {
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

    it( 'Method ngOnInit SHOULD set correct product details WHEN API call is successful', fakeAsync(() => {
        // given
        const siteId = 2;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'findProducts' ).and.stub();

        // when
        underTest.ngOnInit();
        tick(50);

        // then
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.findProducts ).toHaveBeenCalled();
    }));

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

    it( 'Method applyCampaign SHOULD call hideLoader and set isAffiliated to true WHEN API call is successful', fakeAsync(() => {
        // given
        const productDetails = initProductDetails();
        underTest.productDetails = productDetails;
        spyOn( mockCampaignService, 'applyCampaigns' ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( window, 'open' );

        // when
        underTest.applyCampaign(url => { });
        tick( 50 );

        // then
        expect( underTest.showLoader ).toHaveBeenCalledWith();
        expect( underTest.hideLoader ).toHaveBeenCalledWith();
        expect( underTest.productDetails.isAffiliated ).toEqual(true);
    }));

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

    it( 'Method downloadImage SHOULD call downloadImageFileFromBase64Data WHEN base64EncodedImage is not null', fakeAsync(() => {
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
        tick(50);

        // then
        expect( mockFileService.downloadImageFileFromBase64Data ).toHaveBeenCalledWith( 'base64EncodedImage', expectedFileName, expectedFileExtension );
    }));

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

    it( 'Method onSocialMediaChanged SHOULD set correct values and call findProducts WHEN canShowSuccessMessage', () => {
        // given
        const site: Site = new Site( 10, 'All' );
        underTest.canShowSuccessMessage = true;
        spyOn( underTest, 'findProducts' ).and.stub();
        spyOn( underTest, 'closeSuccessMessage' ).and.stub();

        // when
        underTest.onSocialMediaChanged( site );

        // then
        expect( underTest.siteId ).toEqual( site.id.toString() );
        expect( underTest.findProducts ).toHaveBeenCalledWith( site.id.toString() );
        expect( underTest.closeSuccessMessage ).toHaveBeenCalled();
    });

    it( 'Method findProducts SHOULD set correct product values and can buy to earn WHEN product is affiliated and self conversion is allowed', () => {
        // given
        const expectedProductDetails = initProductDetails();
        expectedProductDetails.isAffiliated = true;
        const expectedCampaign = initCampaignDetails();
        spyOn( mockProductService, 'findProductDetails' ).and.returnValue( Observable.of( expectedProductDetails ) );
        spyOn( underTest, 'isECommerce' ).and.stub();
        spyOn( underTest, 'setShortedUrl' ).and.stub();
        spyOn( underTest, 'applyCampaign' ).and.stub();
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.of( expectedCampaign ) );
        
        // when
        underTest.findProducts('10');

        // then
        expect( underTest.productDetails ).toEqual( expectedProductDetails );
        expect( underTest.setShortedUrl ).toHaveBeenCalled();
        expect( underTest.applyCampaign ).not.toHaveBeenCalled();
        expect( underTest.canBuy ).toBeTruthy();
        expect( underTest.isECommerce ).toHaveBeenCalledWith( expectedCampaign );
    });

    it( 'Method findProducts SHOULD set correct product values and call applyCampaign and can not buy to earn WHEN product is not affiliated and self conversion is not allowed', () => {
        // given
        const expectedProductDetails = initProductDetails();
        const expectedCampaign = initCampaignDetails();
        expectedCampaign.selfConversion = selfConversion.NG;
        spyOn( mockProductService, 'findProductDetails' ).and.returnValue( Observable.of( expectedProductDetails ) );
        spyOn( underTest, 'isECommerce' ).and.stub();
        spyOn( underTest, 'applyCampaign' ).and.stub();
        spyOn( underTest, 'setShortedUrl' ).and.stub();
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.of( expectedCampaign ) );
        
        // when
        underTest.findProducts('10');

        // then
        expect( underTest.productDetails ).toEqual( expectedProductDetails );
        expect( underTest.applyCampaign ).toHaveBeenCalled();
        expect( underTest.canBuy ).toBeFalsy();
        expect( underTest.isECommerce ).not.toHaveBeenCalledWith( expectedCampaign );
    });

    it( 'Method findProducts SHOULD call navigatePageNotFound WHEN exception occurred', () => {
        // given
        spyOn( mockProductService, 'findProductDetails' ).and.returnValue(  Observable.throw( new Error( 'error' ) ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( underTest, 'navigatePageNotFound' ).and.stub();
        
        // when
        underTest.findProducts('10');

        // then
        expect( mockProductService.findProductDetails ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( underTest.navigatePageNotFound ).toHaveBeenCalled();
    });

    it( 'Method setShortedUrl SHOULD set correct data WHEN called', () => {
        // given
        underTest.productDetails = initProductDetails();
        const expectedShortedUrl = "shortedUrl";
        spyOn( mockShorterUrlService, 'findShorterUrl' ).and.returnValue( Observable.of( expectedShortedUrl ) );
        spyOn( underTest, 'hideLoader' ).and.stub();
        
        // when
        underTest.setShortedUrl();

        // then
        expect( mockShorterUrlService.findShorterUrl ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( underTest.shortedUrl ).toBe( expectedShortedUrl );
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
        expectedProductDetails.brandName = 'Lazada';
        return expectedProductDetails;
    }
    function initCampaignDetails(): Campaign {
        const expectedCampaignDetails = new Campaign(10, 'Lazada CPS');
        expectedCampaignDetails.selfConversion = selfConversion.ALLOWED;
        return expectedCampaignDetails;
    }
});
