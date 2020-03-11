import { TestBed, inject } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { ProductComponent } from '../../app/dashboard/product/product.component';
import { ActivatedRoute, Router, Params } from '@angular/router';
import { Location } from '@angular/common';
import { ProductService } from '../../app/shared/services/product/product.service';
import { CampaignService } from '../../app/shared/services/campaign/campaign.service';
import { LocalStorageService } from '../../app/shared/services/common';
import { ProductDetails } from '../../app/shared/models/product-details.model';
import { RewardDetails } from '../../app/shared/models/reward-details.model';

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

class MockLocalStorageService {
    getStringItem(): string { return null };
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
describe('ProductComponent', () => {
    let underTest: ProductComponent;
    const mockLocation = new MockLocation();
    let mockRouter = new MockRouter();
    let mockActivatedRoute = new MockActivatedRoute();
    const mockProductService = new MockProductService();
    const mockCampaignService = new MockCampaignService();
    const mockLocalStorageService = new MockLocalStorageService();
    beforeEach(() => {
        mockActivatedRoute = {
                'params': Observable.from( [{ 'productId': '1'}] )
        };
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
        };

        TestBed.configureTestingModule({
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: Location, useValue: mockLocation },
                { provide: Router, useValue: mockRouter },
                { provide: ProductService, useValue: mockProductService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: LocalStorageService, useValue: mockLocalStorageService }
            ]
        });
    });

    beforeEach( inject( [ActivatedRoute, Location, ProductService, CampaignService, Router, LocalStorageService],
        ( route: ActivatedRoute,
                location: Location,
                router: Router,
                productService: ProductService,
                campaignService: CampaignService,
                localStorageService: LocalStorageService ) => {
            underTest = new ProductComponent( route, location, productService, campaignService, router, localStorageService );
        }) );

    it( 'Method ngOnInit SHOULD set correct product details WHEN API call is successful', () => {
        // given
        const expectedProductDetails = new ProductDetails();
        expectedProductDetails.id = 'product SKU';
        expectedProductDetails.name = 'IPad Pro 11';
        expectedProductDetails.description = 'This is Ipad Pro 11';
        expectedProductDetails.countryCode = 'ID';
        expectedProductDetails.imageUrl = 'http://s3.aws-amazon.com/influencer-images/192938123.jpg';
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
        
        const expectedResponse = new MockResponse( expectedProductDetails );
        const siteId = 2;
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( siteId );
        spyOn( mockProductService, 'findProductDetails' ).and.returnValue( Observable.of(expectedProductDetails) );
//        spyOn( underTest, 'navigatePageNotFound' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
//        console.log( underTest.productDetails.campaignId );
//        console.log( expectedResponse );
//        expect (mockProductService.findProductDetails).toHaveBeenCalled();
        expect( underTest.productDetails ).toEqual(expectedProductDetails);
//        expect( underTest.productDetails ).toEqual(expectedProductDetails);
     } );

    function initProductDetails(): ProductDetails {
        const expectedProductDetails = new ProductDetails();
        expectedProductDetails.id = 'product SKU';
        expectedProductDetails.name = 'IPad Pro 11';
        expectedProductDetails.description = 'This is Ipad Pro 11';
        expectedProductDetails.countryCode = 'ID';
        expectedProductDetails.imageUrl = 'http://s3.aws-amazon.com/influencer-images/192938123.jpg';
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
        return expectedProductDetails;
    }
});
