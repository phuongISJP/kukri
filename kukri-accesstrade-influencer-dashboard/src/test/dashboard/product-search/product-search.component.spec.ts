import { TestBed, inject } from '@angular/core/testing';
import { ActivatedRoute, Router, Params } from '@angular/router';
import { Location } from '@angular/common';
import {
    ProductSearchComponent,
    CampaignService,
    Brand
} from '../../../app';
import { Observable } from 'rxjs';
import { LocalStorageService, ProductService } from '../../../app/shared/services';

export class MockLocation {
    back(): void { }
};

export class MockRouter {
    navigate(): void { }
};

class MockActivatedRoute {
    queryParams: Observable<Params> = null;
};

class MockCampaignService {
    getCampaignsAvailableForInfluencer(): Observable<any> { return null; }
}

class MockProductService {
    availableCampaignIds = [1, 2];
    findProductSummaries( siteId: string, pageSize: number, startIndex: number, nameKeyword: string,
            availableCampaignIds: number[]): Observable<any> {
        
        return null;
    };
};

class MockLocalStorageService {
    getStringItem(): string { return null; };
};

describe( 'ProductSearchComponent', () => {
    let underTest: ProductSearchComponent;
    const mockLocation: MockLocation = new MockLocation();
    let mockRouter: MockRouter = new MockRouter();
    let mockActivatedRoute: MockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService: MockCampaignService = new MockCampaignService();
    const mockProductService: MockProductService = new MockProductService();
    const mockLocalStorageService = new MockLocalStorageService();

    beforeEach(() => {
        mockActivatedRoute = {
            'queryParams': Observable.from( [{ 'query': 'nike' }] )
        };
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
        };

        TestBed.configureTestingModule( {
            providers: [
                { provide: Location, useValue: mockLocation },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService},
                { provide: ProductService, useValue: mockProductService},
                { provide: LocalStorageService, useValue: mockLocalStorageService },
            ]
        });
    });

    beforeEach( inject( [Location, Router, ActivatedRoute, CampaignService, ProductService, LocalStorageService],
        ( location: Location, router: Router, route: ActivatedRoute, campaignService: CampaignService,
                productService: ProductService, localStorageService: LocalStorageService) => {
            underTest = new ProductSearchComponent( location, router, route, campaignService,
                    productService, localStorageService);
        }) );

    it( 'Method back SHOULD move to home page WHEN called', () => {
        // when
        underTest.back();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [''], Object( { replaceUrl: true }) );
    });

    it( 'Method onSubmit SHOULD navigate to search result page WHEN validation is successful', () => {
        // given
        underTest.query = 'searchkey';
        const availableCampaignIdsParam = [];
        spyOn( underTest, 'validateQuery' ).and.returnValue( true );

        // when
        underTest.onSubmit();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard/product-result'], Object( {
            queryParams: Object( { query: 'searchkey' }) }) );
    });

    it( 'Method onSubmit SHOULD do nothing WHEN validation is failed', () => {
        // given
        underTest.query = '';
        spyOn( underTest, 'validateQuery' ).and.returnValue( false );

        // when
        underTest.onSubmit();

        // then
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
    });

    it( 'Method validateQuery SHOULD return true WHEN input query is not empty', () => {
        // given
        underTest.query = 'searchkey';

        // when
        const actual = underTest.validateQuery();

        // then
        expect( actual ).toEqual( true );
    });

    it( 'Method validateQuery SHOULD return false WHEN input query is null', () => {
        // given
        underTest.query = null;

        // when
        const actual = underTest.validateQuery();

        // then
        expect( actual ).toEqual( false );
    });

    it( 'Method validateQuery SHOULD return true WHEN input query contains space only', () => {
        //given
        underTest.query = '   ';

        // when
        const actual = underTest.validateQuery();

        // then
        expect( actual ).toEqual( false );
    });

    it( 'Method getCampaignsAvailableForInfluencer SHOULD set correct brands WHEN API call is successful', () => {
        //given
        const brand1: Brand = new Brand();
        const brand2: Brand = new Brand();
        const brand3: Brand = new Brand();
        const brands = [brand1, brand2, brand3];
        spyOn( mockCampaignService, 'getCampaignsAvailableForInfluencer' ).and.returnValue( Observable.of( brands ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        const pairBrand1 = [brand1, brand2];
        const pairBrand2 = [brand3];
        const expected = [pairBrand1, pairBrand2];

        // when
        underTest.getCampaignsAvailableForInfluencer();

        // then
        expect( underTest.brands ).toEqual( expected );
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
    });

    it( 'Method getCampaignsAvailableForInfluencer SHOULD set brands is empty WHEN no data found', () => {
        // given
        const brands = [];
        spyOn( mockCampaignService, 'getCampaignsAvailableForInfluencer' ).and.returnValue( Observable.of( brands ) );
        const expected = [];
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.getCampaignsAvailableForInfluencer();

        // then
        expect( underTest.brands ).toEqual( expected );
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
    });
});
