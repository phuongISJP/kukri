import { FilterComponent } from './../../../../app/shared/components/filter/filter.component';
import { TestBed, inject } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import {
    CampaignService,
    SiteService,
    CategoryFilter,
    mainCategoryType,
    ALL
} from '../../../../app';
import { Params, Router, ActivatedRoute } from '@angular/router';

export class MockActivatedRoute {
    params: Observable<Params> = null;
};
export class MockRouter {
    navigate(): void { }
    routeReuseStrategy(): void {}
};
class MockCampaignService {
    getCampaignsAvailableForInfluencer(siteId: string): Observable<any> {
        return of([]);
    }
    getProductCategories(brand: string, campaignCategoryType: string): Observable<any> {
        return of([""]);
    }
    getMaxPrice(): Observable<any> {
        return of();
    }
};

class MockSiteService {
    getCurrentSiteId(): string {
        return "1";
    }
}
describe( 'FilterComponent', () => {
    let underTest: FilterComponent;
    const mockRouter: MockRouter = new MockRouter();
    const mockActivatedRoute: MockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockSiteService = new MockSiteService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: Router, useValue: mockRouter },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService }
            ]
        });
    });

    beforeEach( inject( [ActivatedRoute, Router, CampaignService, SiteService],
        ( route: ActivatedRoute, router: Router, campaignService: CampaignService, siteService: SiteService ) => {
            underTest = new FilterComponent( route, router, campaignService, siteService );
        }) );

    it( 'Method ngOnInit SHOULD load all data WHEN page is search page', () => {
        // given
        underTest.isBrandPage = true;
        spyOn( underTest, 'setValueFromPathParams' ).and.stub();
        spyOn( underTest, 'getProductCategories' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.getProductCategories ).toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD load all data WHEN page is brand page', () => {
        // given
        underTest.isBrandPage = false;
        spyOn( underTest, 'setValueFromPathParams' ).and.stub();
        spyOn( underTest, 'getBrands' ).and.stub();
        spyOn( underTest, 'getProductCategories' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.getBrands ).toHaveBeenCalled();
        expect( underTest.getProductCategories ).not.toHaveBeenCalled();
    });

    it( 'Method getProductCategories SHOULD get product categories WHEN called', () => {
        // given
        underTest.selectedBrand = 'selectedBrand';
        underTest.selectedCampaignCategoryType = 'undefined';
        const productCategories = [new CategoryFilter( 0, ALL, false ), new CategoryFilter( 1, "Category1", false ), new CategoryFilter( 2, "Category2", false ) ]
        const productCategoriesTags = [ALL];
        const productCategoriesSearched = productCategories;
        underTest.selectedCategories = [];
        spyOn( mockCampaignService, 'getProductCategories' ).withArgs( 'selectedBrand', 'undefined' ).and.returnValue(Observable.of(["Category1", "Category2"]));
        spyOn( mockCampaignService, 'getMaxPrice' ).and.returnValue( Observable.of(123));
        spyOn( underTest, 'getProductCategoriesTags' ).and.stub();
        spyOn( underTest, 'initScript' ).and.stub;

        // when
        underTest.getProductCategories();

        // then
        expect( productCategories ).toEqual( underTest.productCategories );
        expect( productCategoriesTags ).toEqual( underTest.productCategoriesTags );
        expect( productCategoriesSearched ).toEqual( underTest.productCategoriesSearched );
        expect( underTest.initScript ).toHaveBeenCalled();
        expect( '123' ).toEqual( underTest.maxPrice );
    });

    it( 'Method getBrands SHOULD get brands of specify category WHEN selected campaign category is specify', () => {
        // given
        const currentSiteId = '1';
        underTest.selectedCampaignCategoryType = "ECOMMERCE";
        const brands = ["name1", "name2"];
        const campaignCategories = {"E-Commerce" : [{id:1, name:"name1", imageUrl:"imageUrl1"},{id:2, name:"name2", imageUrl:"imageUrl2"}]};
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue(currentSiteId);
        spyOn( mockCampaignService, 'getCampaignsAvailableForInfluencer' ).withArgs(currentSiteId).and.returnValue( Observable.of( campaignCategories ) );
        spyOn( underTest, 'getSelectedCampaignCategory' ).withArgs('ECOMMERCE').and.returnValue( mainCategoryType.ECOMMERCE );
        spyOn( mockCampaignService, 'getMaxPrice' ).and.returnValue( Observable.of(123.12) );
        spyOn( mockCampaignService, 'getProductCategories' ).withArgs( ALL, 'ECOMMERCE' ).and.returnValue(Observable.of(["Category1", "Category2"]));
        spyOn( underTest, 'initScript' ).and.stub;
        spyOn( underTest, 'getProductCategoriesTags' ).and.stub();
        
        // when
        underTest.getBrands();

        // then
        expect( brands ).toEqual( underTest.brands );
        expect( brands ).toEqual( underTest.searchedBrands );
        expect( underTest.getSelectedCampaignCategory ).toHaveBeenCalledWith('ECOMMERCE');
    });

    it( 'Method getBrands SHOULD get brands of all categories WHEN selected campaign category is not specify', () => {
        // given
        underTest.selectedCampaignCategoryType = undefined;
        const currentSiteId = '1';
        const brands = ["name1", "name2", "name3"];
        const campaignCategories = {"Others": [{id:3, name:"name3", imageUrl:"imageUrl3"}], "E-Commerce" : [{id:1, name:"name1", imageUrl:"imageUrl1"},{id:2, name:"name2", imageUrl:"imageUrl2"}]};
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );
        spyOn( mockCampaignService, 'getCampaignsAvailableForInfluencer' ).withArgs(currentSiteId).and.returnValue(Observable.of(campaignCategories));
        spyOn( mockCampaignService, 'getMaxPrice' ).and.returnValue( Observable.of(123.12) );
        spyOn( mockCampaignService, 'getProductCategories' ).withArgs( ALL, undefined ).and.returnValue(Observable.of(["Category1", "Category2"]));
        spyOn( underTest, 'getProductCategoriesTags' ).and.stub();
        spyOn( underTest, 'initScript' ).and.stub;
        spyOn( underTest, 'getSelectedCampaignCategory' ).and.stub();

        // when
        underTest.getBrands();

        // then
        expect( brands ).toEqual( underTest.brands );
        expect( underTest.getSelectedCampaignCategory ).not.toHaveBeenCalledWith();
    });

    it( 'Method getSelectedCampaignCategory SHOULD return correct data WHEN selected campaign category is correct', () => {
        // given
        const selectedCampaignCategoryType = "ECOMMERCE";

        // when
        const actual = underTest.getSelectedCampaignCategory(selectedCampaignCategoryType);

        // then
        expect( mainCategoryType.ECOMMERCE ).toEqual( actual );
    });

    it( 'Method getSelectedCampaignCategory SHOULD return correct data WHEN selected campaign category is not correct', () => {
        // given
        const selectedCampaignCategoryType = "ECCOMMERCE";

        // when
        const actual = underTest.getSelectedCampaignCategory(selectedCampaignCategoryType);

        // then
        expect( mainCategoryType.ECOMMERCE ).toEqual( actual );
    });

    it( 'Method controlCategoryFilter SHOULD handle check all WHEN checkbox all is checked', () => {
        // given
        const event = {target: {checked: true}};
        const index = 0;
        spyOn( underTest, 'handleCheckAll' ).and.stub();
        spyOn( underTest, 'getProductCategoriesTags' ).and.stub();

        // when
        underTest.controlCategoryFilter(index, event);

        // then
        expect( underTest.handleCheckAll ).toHaveBeenCalled();
    });

    it( 'Method controlCategoryFilter SHOULD handle check item WHEN checkbox item is checked', () => {
        // given
        const event = {target: {checked: true}};
        const index = 1;
        spyOn( underTest, 'handleCheckItem' ).and.stub();
        spyOn( underTest, 'getProductCategoriesTags' ).and.stub();

        // when
        underTest.controlCategoryFilter(index, event);

        // then
        expect( underTest.handleCheckItem ).toHaveBeenCalled();
    });

    it( 'Method handleCheckAll SHOULD check all WHEN checkbox all is checked', () => {
        // given
        const checked = true;
        const productCategories = [new CategoryFilter( 0, ALL, true ), new CategoryFilter( 1, "Category1", true ), new CategoryFilter( 2, "Category2", true ) ]
        underTest.productCategories = [new CategoryFilter( 0, ALL, false ), new CategoryFilter( 1, "Category1", false ), new CategoryFilter( 2, "Category2", true ) ]

        // when
        underTest.handleCheckAll(checked);

        // then
        expect( productCategories ).toEqual( underTest.productCategories );
    });

    it( 'Method handleCheckAll SHOULD uncheck all WHEN checkbox all is not checked', () => {
        // given
        const checked = false;
        const productCategories = [new CategoryFilter( 0, ALL, false ), new CategoryFilter( 1, "Category1", false ), new CategoryFilter( 2, "Category2", false ) ]
        underTest.productCategories = [new CategoryFilter( 0, ALL, true ), new CategoryFilter( 1, "Category1", false ), new CategoryFilter( 2, "Category2", true ) ]

        // when
        underTest.handleCheckAll(checked);

        // then
        expect( productCategories ).toEqual( underTest.productCategories );
    });

    it( 'Method handleCheckItem SHOULD checked item WHEN others items checked', () => {
        // given
        const checked = true;
        const index = 1;
        const productCategories = [new CategoryFilter( 0, ALL, true ), new CategoryFilter( 1, "Category1", true ), new CategoryFilter( 2, "Category2", true ) ]
        underTest.productCategories = [new CategoryFilter( 0, ALL, true ), new CategoryFilter( 1, "Category1", false ), new CategoryFilter( 2, "Category2", true ) ]
        spyOn( underTest, 'isAllChecked' ).and.returnValue( true );

        // when
        underTest.handleCheckItem(index, checked);

        // then
        expect( productCategories ).toEqual( underTest.productCategories );
    });

    it( 'Method handleCheckItem SHOULD checked item WHEN not all items checked', () => {
        // given
        const checked = true;
        const index = 1;
        const productCategories = [new CategoryFilter( 0, ALL, false ), new CategoryFilter( 1, "Category1", true ), new CategoryFilter( 2, "Category2", false ) ]
        underTest.productCategories = [new CategoryFilter( 0, ALL, false ), new CategoryFilter( 1, "Category1", false ), new CategoryFilter( 2, "Category2", false ) ]
        spyOn( underTest, 'isAllChecked' ).and.returnValue( false );

        // when
        underTest.handleCheckItem(index, checked);

        // then
        expect( productCategories ).toEqual( underTest.productCategories );
    });

    it( 'Method isAllChecked SHOULD return true checked WHEN all checked except first item', () => {
        // given
        underTest.productCategories = [new CategoryFilter( 0, ALL, false ), new CategoryFilter( 1, "Category1", true ), new CategoryFilter( 2, "Category2", true ) ]

        // when
        const acutal = underTest.isAllChecked();

        // then
        expect( acutal ).toBeTruthy();
    });

    it( 'Method isAllChecked SHOULD return false checked WHEN not all checked except first item', () => {
        // given
        underTest.productCategories = [new CategoryFilter( 0, ALL, false ), new CategoryFilter( 1, "Category1", false ), new CategoryFilter( 2, "Category2", false ) ]

        // when
        const acutal = underTest.isAllChecked();

        // then
        expect( acutal ).toBeFalsy();
    });

    it( 'Method getProductCategoriesTags SHOULD create emtpy tags WHEN selected product category is empty', () => {
        // given
        underTest.productCategories = [new CategoryFilter( 0, ALL, false ), new CategoryFilter( 1, "Category1", false ), new CategoryFilter( 2, "Category2", false ) ]

        // when
        underTest.getProductCategoriesTags();

        // then
        expect( [] ).toEqual( underTest.productCategoriesTags );
    });

    it( 'Method getProductCategoriesTags SHOULD create correctly tags WHEN selected product category is all', () => {
        // given
        underTest.productCategories = [new CategoryFilter( 0, ALL, true ), new CategoryFilter( 1, "Category1", true ), new CategoryFilter( 2, "Category2", false ) ]

        // when
        underTest.getProductCategoriesTags();

        // then
        expect( [ALL] ).toEqual( underTest.productCategoriesTags );
    });

    it( 'Method getProductCategoriesTags SHOULD create correctly tags WHEN selected product category is greater than 0 and less than 3', () => {
        // given
        underTest.productCategories = [new CategoryFilter( 0, ALL, false ), new CategoryFilter( 1, "Category1", true ), new CategoryFilter( 2, "Category2", false ) ]

        // when
        underTest.getProductCategoriesTags();

        // then
        expect( underTest.productCategoriesTags ).toEqual( ["Category1"] );
    });

    it( 'Method getProductCategoriesTags SHOULD add tags ... WHEN selected product category is greater than 3', () => {
        // given
        underTest.productCategories = [new CategoryFilter( 0, ALL, false ), new CategoryFilter( 1, "Category1", true ), new CategoryFilter( 2, "Category2", true ), new CategoryFilter( 3, "Category3", true ) ]

        // when
        underTest.getProductCategoriesTags();

        // then
        expect( ["Category1", "Category2", "..."] ).toEqual(  underTest.productCategoriesTags);
    });
});
