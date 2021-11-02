import { TestBed, inject } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { ActivatedRoute, Router, Params } from '@angular/router';
import { Location } from '@angular/common';
import { SearchComponent } from '../../../app/dashboard/search/search.component';
import { LocalStorageService, ProductService, CreativeService, SiteService, CampaignService } from '../../../app/shared/services';
import { ProductSummary, CreativeSummary, CreativeDetails } from '../../../app/shared/models';
class MockActivatedRoute {
    queryParams: Observable<Params> = null;
};

class MockRouter {
    navigate(): void { }
};

class MockLocation {
    back(): void { }
};

class MockLocalStorageService {
    getStringItem(): string { return null; };
    setItem(): void { };
};

class MockProductService {
    findProductSummaries( siteId: string, pageSize: number, startIndex: number, nameKeyword: string, brand: string, campaignCategoryType: string ): Observable<any> {
        return Observable.of( null );
    };
    countProductCreative(includeProduct: boolean, includeCreative: boolean, siteId: string, keyword: string, brand: string, categories: string, campaignCategoryType: string, minPrice: number, maxPrice: number ): Observable<any> {
        return Observable.of( null );
    };
};

class MockCreativeService {
    findCreatives(keyword: string, brand: string, campaignCategoryType: string, size: number) : Observable<any> {
        return Observable.of( null );
    };
};

class MockCampaignService {
    getCampaignsAvailableForInfluencer(siteId: string): Observable<any> {
        return of([{id:1, name:"name1", imageUrl:"imagrUrl1"}, {id:2, name:"name2", imageUrl:"imagrUrl2"}]);
    }
    getProductCategories(brand: string): Observable<any> {
        return of([""]);
    }
};

class MockSiteService {
    getCurrentSiteId(): string {
        return "1";
    }
}

describe( 'SearchComponent', () => {
    let underTest: SearchComponent;
    let mockActivatedRoute = new MockActivatedRoute();
    let mockRouter = new MockRouter();
    const mockLocation = new MockLocation();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockProductService = new MockProductService();
    const mockCreativeService = new MockCreativeService();
    const mockSiteService = new MockSiteService();
    const mockCampaignService = new MockCampaignService();

    const keywordParam = 'nike';
    const brandParam = 'lazada';
    const campaignCategoryTypeParam = 'E-commerce';
    const sortByParam = 'REWARD';
    const sortTypeParam = 'DESC';

    beforeEach(() => {
        mockActivatedRoute = {
            'queryParams': Observable.from( [{ 'keyword': keywordParam, 'brand': brandParam, 'campaignCategoryType': campaignCategoryTypeParam, 'sortBy': sortByParam, 'sortType': sortTypeParam }] )
        };
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
        };

        TestBed.configureTestingModule( {
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: Location, useValue: mockLocation },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: ProductService, useValue: mockProductService },
                { provide: Router, useValue: mockRouter },
                { provide: CreativeService, useValue: mockCreativeService, },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService }
            ]
        });
    });

    beforeEach( inject( [ActivatedRoute, Location, LocalStorageService, ProductService, Router, CreativeService, CampaignService, SiteService],
        ( route: ActivatedRoute,
            location: Location,
            localStorageService: LocalStorageService,
            productService: ProductService,
            router: Router,
            creativeService: CreativeService,
            campaignService: CampaignService,
            siteService: SiteService ) => {
            underTest = new SearchComponent( route, location, localStorageService, productService, router, creativeService, campaignService, siteService );
        }) );

    it( 'Method ngOnInit SHOULD set correct parameter keyword and call getProductSummaries WHEN called', () => {
        // given
        spyOn( underTest, 'getCreativeProductSummaries' ).and.stub();
        spyOn( underTest, 'getBrands' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.getCreativeProductSummaries ).toHaveBeenCalled();
        expect( underTest.getBrands ).toHaveBeenCalled();
        expect( underTest.keyword ).toEqual( keywordParam );
        expect( underTest.selectedBrand ).toEqual( brandParam );
        expect( underTest.campaignCategoryType ).toEqual( campaignCategoryTypeParam );
        expect( underTest.sortBy ).toEqual( sortByParam );
        expect( underTest.sortType ).toEqual( sortTypeParam );
        expect( underTest.campaignCategoryType ).toEqual( campaignCategoryTypeParam );
    });

    it( 'Method switchBrand SHOULD navigate correct url WHEN key word is not null', () => {
        // when
        underTest.bindingSearchText('nike');

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith([], Object({queryParams: {keyword: "nike", brandPage: undefined, brand: undefined, campaignCategoryType: "", categoryPage: undefined}, replaceUrl: true}));
    });

    it( 'Method getProductSummaries SHOULD set correct product summary WHEN product list has data and API call is successful', () => {
        // given
        underTest.isShowProduct = true;
        const productSummary1: ProductSummary = new ProductSummary();
        const productSummary2: ProductSummary = new ProductSummary();
        const productSummary3: ProductSummary = new ProductSummary();
        const expectedProductSummarys = [productSummary1, productSummary2, productSummary3];
        spyOn( mockProductService, 'findProductSummaries' ).and.returnValue( Observable.of( expectedProductSummarys ) );

        // when
        underTest.getProductSummaries();

        // then
        expect( underTest.products ).toEqual( expectedProductSummarys );
        expect( underTest.isNoMoreResult ).toBeFalsy();
        expect( underTest.isSearching ).toBeFalsy();
    });

    it( 'Method getProductSummaries SHOULD set isNoMoreResult to true WHEN product list has data and no data found', () => {
        // given
        underTest.isShowProduct = true;
        const productSummary = [];
        spyOn( mockProductService, 'findProductSummaries' ).and.returnValue( Observable.of( productSummary ) );
        const expected = [];

        // when
        underTest.getProductSummaries();

        // then
        expect( underTest.products ).toEqual( expected );
        expect( underTest.isNoMoreResult ).toBeTruthy();
    });

    it( 'Method getProductSummaries SHOULD call API WHEN product list has no data', () => {
        // given
        underTest.isShowProduct = false;
        spyOn( mockProductService, 'findProductSummaries' );

        // when
        underTest.getProductSummaries();

        // then
        expect( mockProductService.findProductSummaries ).not.toHaveBeenCalled();
    });

    it( 'Method onScrollDown SHOULD set isLimitReached to true WHEN max document count was reached', () => {
        // given
        underTest.startIndex = 500;

        // when
        underTest.onScrollDown();

        // then
        expect( underTest.isLimitReached ).toBeTruthy();
    });

    it( 'Method onScrollDown SHOULD call getProductSummaries and set correct startIndex WHEN startIndex is less than max document count', () => {
        // given
        underTest.startIndex = 20;
        spyOn( underTest, 'getProductSummaries' ).and.stub();
        const expectedStartIndex = 40;

        // when
        underTest.onScrollDown();

        // then
        expect( underTest.startIndex ).toEqual( expectedStartIndex );
        expect( underTest.getProductSummaries ).toHaveBeenCalled();
        expect( underTest.isLimitReached ).toBeFalsy();
    });

    it( 'Method getCreativeProductSummaries SHOULD set correct product summary and creative data and set isShowCreative and isShowProduct equals true WHEN API call is successful', () => {
        // given
        const productSummary1: ProductSummary = new ProductSummary();
        const productSummary2: ProductSummary = new ProductSummary();
        const productSummary3: ProductSummary = new ProductSummary();
        const expectedProductSummarys = [productSummary1, productSummary2, productSummary3];
        const creativeSummary1: CreativeSummary = new CreativeSummary();
        const creativeSummary2: CreativeSummary = new CreativeSummary();
        const creativeDetails1 : CreativeDetails = new CreativeDetails();
        const creativeDetails2 : CreativeDetails = new CreativeDetails();
        const creativeDetails3 : CreativeDetails = new CreativeDetails();
        const creativeDetails4 : CreativeDetails = new CreativeDetails();
        creativeSummary1.creatives = [creativeDetails1, creativeDetails2];
        creativeSummary2.creatives = [creativeDetails3, creativeDetails4];
        const expectedCreativeSummarys = [creativeSummary1, creativeSummary2];
        const expectedCreatives = [creativeDetails1, creativeDetails2, creativeDetails3, creativeDetails4];
        spyOn( underTest, 'showLoader').and.stub();
        spyOn( underTest, 'hideLoader').and.stub();
        spyOn( mockProductService, 'findProductSummaries' ).and.returnValue( Observable.of( expectedProductSummarys ) );
        spyOn( mockCreativeService, 'findCreatives' ).and.returnValue( Observable.of( expectedCreativeSummarys ) );
        spyOn( underTest, 'initScript').and.stub();
        spyOn( underTest, 'changeDefaultSortBy').and.stub();

        // when
        underTest.getCreativeProductSummaries();

        // then
        expect( underTest.products ).toEqual( expectedProductSummarys );
        expect( underTest.creatives ).toEqual( expectedCreatives );
        expect( underTest.isShowProduct ).toBeTruthy();
        expect( underTest.isShowCreative ).toBeTruthy();
        expect( underTest.isSearching ).toBeFalsy();
        expect( underTest.initScript ).toHaveBeenCalled();
        expect( underTest.changeDefaultSortBy ).toHaveBeenCalled();
    });

    it( 'Method getCreativeProductSummaries SHOULD set correct product summary and creative data and set isShowCreative equals false and isShowProduct equals true WHEN API not found creatives data', () => {
        // given
        const productSummary1: ProductSummary = new ProductSummary();
        const productSummary2: ProductSummary = new ProductSummary();
        const productSummary3: ProductSummary = new ProductSummary();
        const expectedProductSummarys = [productSummary1, productSummary2, productSummary3];
        const expectedCreativeSummarys = [];
        const expectedCreatives = [];
        spyOn( underTest, 'showLoader').and.stub();
        spyOn( underTest, 'hideLoader').and.stub();
        spyOn( mockProductService, 'findProductSummaries' ).and.returnValue( Observable.of( expectedProductSummarys ) );
        spyOn( mockCreativeService, 'findCreatives' ).and.returnValue( Observable.of( expectedCreativeSummarys ) );
        spyOn( underTest, 'initScript').and.stub();
        spyOn( underTest, 'changeDefaultSortBy').and.stub();

        // when
        underTest.getCreativeProductSummaries();

        // then
        expect( underTest.products ).toEqual( expectedProductSummarys );
        expect( underTest.creatives ).toEqual( expectedCreatives );
        expect( underTest.isShowProduct ).toBeTruthy();
        expect( underTest.isShowCreative ).toBeFalsy();
        expect( underTest.isSearching ).toBeFalsy();
        expect( underTest.initScript ).toHaveBeenCalled();
        expect( underTest.changeDefaultSortBy ).toHaveBeenCalled();
    });

    it( 'Method getCreativeProductSummaries SHOULD set correct product summary and creative data and set isShowCreative equals true and isShowProduct equals false WHEN API not found products data', () => {
        // given
        const expectedProductSummarys = [];
        const creativeSummary1: CreativeSummary = new CreativeSummary();
        const creativeSummary2: CreativeSummary = new CreativeSummary();
        const creativeDetails1 : CreativeDetails = new CreativeDetails();
        const creativeDetails2 : CreativeDetails = new CreativeDetails();
        const creativeDetails3 : CreativeDetails = new CreativeDetails();
        const creativeDetails4 : CreativeDetails = new CreativeDetails();
        creativeSummary1.creatives = [creativeDetails1, creativeDetails2];
        creativeSummary2.creatives = [creativeDetails3, creativeDetails4];
        const expectedCreativeSummarys = [creativeSummary1, creativeSummary2];
        const expectedCreatives = [creativeDetails1, creativeDetails2, creativeDetails3, creativeDetails4];
        spyOn( mockProductService, 'findProductSummaries' ).and.returnValue( Observable.of( expectedProductSummarys ) );
        spyOn( mockCreativeService, 'findCreatives' ).and.returnValue( Observable.of( expectedCreativeSummarys ) );
        spyOn( underTest, 'initScript').and.stub();
        spyOn( underTest, 'showLoader').and.stub();
        spyOn( underTest, 'hideLoader').and.stub();
        spyOn( underTest, 'changeDefaultSortBy').and.stub();

        // when
        underTest.getCreativeProductSummaries();

        // then
        expect( underTest.products ).toEqual( expectedProductSummarys );
        expect( underTest.creatives ).toEqual( expectedCreatives );
        expect( underTest.isShowProduct ).toBeFalsy();
        expect( underTest.isShowCreative ).toBeTruthy();
        expect( underTest.isSearching ).toBeFalsy();
        expect( underTest.initScript ).toHaveBeenCalled();
        expect( underTest.changeDefaultSortBy ).toHaveBeenCalled();
    });
});
