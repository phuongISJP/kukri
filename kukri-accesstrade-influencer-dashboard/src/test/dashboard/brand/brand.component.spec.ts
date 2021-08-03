import { TestBed, inject } from '@angular/core/testing';
import { ActivatedRoute, Router, Params } from '@angular/router';
import { Location } from '@angular/common';
import {
    BrandComponent,
    CampaignService,
    CreativeService,
    Brand
} from '../../../app';
import { Observable } from 'rxjs';
import { SiteService, LocalStorageService } from '../../../app/shared/services';
import { BrandDetails, CreativeDetails } from 'src/app/shared/models/creative';
import { localStorageName, sortBys, sortTypes } from '../../../app/shared/constants';

export class MockLocation {
    back(): void { }
};

export class MockRouter {
    navigate(): void { }
};

class MockActivatedRoute {
    params: Observable<Params> = null;
    queryParams: Observable<Params> = null;
};

class MockCampaignService {
    getCampaignsAvailableForInfluencer(): Observable<any> { return null; }
}

class MockCreativeService {
    findCreatives(): Observable<any> { return null; }
}

class MockSiteService {
    getCurrentSiteId(): string { return null; };
};

class MockLocalStorageService {
    getStringItem(): string { return null; };
    setItem(): void { };
};

describe('BrandComponent', () => {
    let underTest: BrandComponent;
    const mockLocation: MockLocation = new MockLocation();
    let mockRouter: MockRouter = new MockRouter();
    let mockActivatedRoute: MockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService: MockCampaignService = new MockCampaignService();
    const mockCreativeService: MockCreativeService = new MockCreativeService();
    const mockSiteService = new MockSiteService();
    const mockLocalStorageService = new MockLocalStorageService();

    beforeEach(() => {
        mockActivatedRoute = {
            'params': Observable.from([{ 'categoryName': 'e-commerce' }]),
            'queryParams': Observable.from([{ 'brand': 'NaiinBooks' }])
        };

        mockRouter = {
            navigate: jasmine.createSpy('navigate'),
        };

        TestBed.configureTestingModule({
            providers: [
                { provide: Location, useValue: mockLocation },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: SiteService, useValue: mockSiteService },
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
            ]
        });
    });

    beforeEach(inject([Location, Router, ActivatedRoute, SiteService, CreativeService, CampaignService, LocalStorageService],
        (location: Location, router: Router, route: ActivatedRoute, siteService: SiteService,
            creativeService: CreativeService, campaignService: CampaignService, localStorageService: LocalStorageService) => {
            underTest = new BrandComponent(location, router, route, siteService,
                creativeService, campaignService, localStorageService);
        }));

    it('Method ngOnInit SHOULD set correct brands and creatives and currentBrandImageUrl WHEN API call is successful and currentCategoryName is e-commerce', () => {
        //given
        const brand: Brand = new Brand();
        brand.name = ('NaiinBooks');
        brand.imageUrl = 'abc';
        const brands = [brand];
        const categoryDetails = { 'E-Commerce': brands }
        const creative: CreativeDetails = new CreativeDetails();
        const creatives = [creative];
        const brandDetails: BrandDetails = { 'brandName': 'NaiinBooks', 'creatives': creatives }
        const brandsDetails = [brandDetails];

        spyOn(mockCampaignService, 'getCampaignsAvailableForInfluencer').and.returnValue(Observable.of(categoryDetails));
        spyOn(mockCreativeService, 'findCreatives').and.returnValue(Observable.of(brandsDetails));

        spyOn(underTest, 'setCurrentCategoryNameFromPathParams').and.callFake(function () {
            underTest.currentCategoryName = 'e-commerce';
        });

        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();

        const expectedBrands = brands;
        const expectedCreatives = creatives;
        const expectedCurrentBrandImageUrl = brand.imageUrl;
        // when
        underTest.ngOnInit();

        // then
        expect(expectedBrands).toEqual(underTest.brands);
        expect(expectedCreatives).toEqual(underTest.creatives);
        expect(expectedCurrentBrandImageUrl).toEqual(underTest.currentBrandImageUrl);
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
    });

    it('Method ngOnInit SHOULD set correct brands and creatives and currentBrandImageUrl WHEN API call is successful and currentCategoryName is is financial', () => {
        //given
        const brand: Brand = new Brand();
        brand.name = ('NaiinBooks');
        brand.imageUrl = 'abc';
        const brands = [brand];
        const categoryDetails = { 'Financial': brands }
        const creative: CreativeDetails = new CreativeDetails();
        const creatives = [creative];
        const brandDetails: BrandDetails = { 'brandName': 'NaiinBooks', 'creatives': creatives }
        const brandsDetails = [brandDetails];

        spyOn(mockCampaignService, 'getCampaignsAvailableForInfluencer').and.returnValue(Observable.of(categoryDetails));
        spyOn(mockCreativeService, 'findCreatives').and.returnValue(Observable.of(brandsDetails));
        spyOn(underTest, 'setCurrentCategoryNameFromPathParams').and.callFake(function () {
            underTest.currentCategoryName = 'financial';
        });

        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();

        const expectedBrands = brands;
        const expectedCreatives = creatives;
        const expectedCurrentBrandImageUrl = brand.imageUrl;
        // when
        underTest.ngOnInit();

        // then
        expect(expectedBrands).toEqual(underTest.brands);
        expect(expectedCreatives).toEqual(underTest.creatives);
        expect(expectedCurrentBrandImageUrl).toEqual(underTest.currentBrandImageUrl);
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
    });

    it('Method ngOnInit SHOULD set correct brands and creatives and currentBrandImageUrl WHEN API call is successful and currentCategoryName is is financial', () => {
        //given
        const brand: Brand = new Brand();
        brand.name = ('NaiinBooks');
        brand.imageUrl = 'abc';
        const brands = [brand];
        const categoryDetails = { 'Others': brands }
        const creative: CreativeDetails = new CreativeDetails();
        const creatives = [creative];
        const brandDetails: BrandDetails = { 'brandName': 'NaiinBooks', 'creatives': creatives }
        const brandsDetails = [brandDetails];

        spyOn(mockCampaignService, 'getCampaignsAvailableForInfluencer').and.returnValue(Observable.of(categoryDetails));
        spyOn(mockCreativeService, 'findCreatives').and.returnValue(Observable.of(brandsDetails));
        spyOn(underTest, 'setCurrentCategoryNameFromPathParams').and.callFake(function () {
            underTest.currentCategoryName = 'others';
        });

        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();

        const expectedBrands = brands;
        const expectedCreatives = creatives;
        const expectedCurrentBrandImageUrl = brand.imageUrl;
        // when
        underTest.ngOnInit();

        // then
        expect(expectedBrands).toEqual(underTest.brands);
        expect(expectedCreatives).toEqual(underTest.creatives);
        expect(expectedCurrentBrandImageUrl).toEqual(underTest.currentBrandImageUrl);
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
    });

    it('Method ngOnInit SHOULD set empty creatives WHEN API call is successful', () => {
        //given
        const brand: Brand = new Brand();
        brand.name = ('NaiinBooks');
        brand.imageUrl = 'abc';
        const brands = [brand];
        const categoryDetails = { 'E-Commerce': brands }
        const brandDetails: BrandDetails = new BrandDetails();
        brandDetails.creatives = [];
        const brandsDetails = [brandDetails];

        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(2);
        spyOn(mockCampaignService, 'getCampaignsAvailableForInfluencer').and.returnValue(Observable.of(categoryDetails));
        spyOn(mockCreativeService, 'findCreatives').and.returnValue(Observable.of(brandsDetails));
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();

        const expectedBrands = brands;
        const expectedCreatives = [];
        const expectedCurrentBrandImageUrl = brand.imageUrl;
        // when
        underTest.ngOnInit();

        // then
        expect(expectedBrands).toEqual(underTest.brands);
        expect(expectedCreatives).toEqual(underTest.creatives);
        expect(expectedCurrentBrandImageUrl).toEqual(underTest.currentBrandImageUrl);
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
    });

    it('Method setCurrentCategoryNameFromPathParams SHOULD set correct currentCategoryName WHEN call', () => {
        //given
        const expected = 'e-commerce';

        // when
        underTest.setCurrentCategoryNameFromPathParams();

        // then
        expect(expected).toEqual(underTest.currentCategoryName);
    });

    it( 'Method initSortElementFromLocalStorage SHOULD work correctly WHEN called', () => {
        // given
        const sortName = 'Recommend';
        const sortByStorage = 'PRICE';
        const sortTypeStorage = 'DESC';
        const sortBy = {};
        const sortType = {};
        const localStorageServiceSpyOn = spyOn( mockLocalStorageService, 'getStringItem' );
        localStorageServiceSpyOn.withArgs(localStorageName.sortBy).and.returnValue( sortByStorage );
        localStorageServiceSpyOn.withArgs(localStorageName.sortType).and.returnValue( sortTypeStorage );
        spyOn( underTest, 'getSortBy' ).withArgs(sortByStorage).and.returnValue( sortBy );
        spyOn( underTest, 'getSortType' ).withArgs(sortTypeStorage).and.returnValue( sortType );
        spyOn( underTest, 'getSortedFromLocalStorage' ).and.returnValue( sortName );

        // when
        underTest.initSortElementFromLocalStorage();

        // then
        expect( underTest.sortName ).toEqual( sortName );
    });

    it( 'Method sortProductCreative SHOULD work sort by default WHEN given sortBy is default', () => {
        // given
        const sortBy = sortBys.DEFAULT;
        const sortType = sortTypes.DESC;
        spyOn( mockLocalStorageService, 'setItem' ).withArgs(localStorageName.sortBy, sortBy.name);

        // when
        underTest.sortProductCreative(sortBy, sortType);

        // then
        expect( mockRouter.navigate ).toHaveBeenCalled();
        expect( underTest.sortName ).toEqual(sortBy.value);
    });

    it( 'Method sortProductCreative SHOULD work sort by correctly WHEN given sortBy is not default', () => {
        // given
        const sortBy = sortBys.PRICE;
        const sortType = sortTypes.DESC;
        const sortName = 'Price - highest first';
        const localStorageServiceSpyOn = spyOn( mockLocalStorageService, 'setItem' );
        localStorageServiceSpyOn.withArgs(localStorageName.sortBy, sortBy.name);
        localStorageServiceSpyOn.withArgs(localStorageName.sortType, sortType.name);

        // when
        underTest.sortProductCreative(sortBy, sortType);

        // then
        expect( mockRouter.navigate ).toHaveBeenCalled();
        expect( underTest.sortName ).toEqual(sortName);
    });

    it( 'Method getSortBy SHOULD return default data WHEN the input name is not valid', () => {
        // given
        const sortByName = 'ABC';

        // when
        const actual = underTest.getSortBy(sortByName);

        // then
        expect(sortBys.DEFAULT ).toEqual( actual );
    });

    it( 'Method getSortBy SHOULD return correct sortBy data WHEN the input name is valid', () => {
        // given
        const sortByName = 'PRICE';

        // when
        const actual = underTest.getSortBy(sortByName);

        // then
        expect(sortBys.PRICE ).toEqual( actual );
    });

    it( 'Method getSortType SHOULD return default data WHEN the input name is not valid', () => {
        // given
        const sortByName = 'XYZ';

        // when
        const actual = underTest.getSortType(sortByName);

        // then
        expect(sortTypes.DESC ).toEqual( actual );
    });

    it( 'Method getSortType SHOULD return correct sortBy data WHEN the input name is valid', () => {
        // given
        const sortByName = 'ASC';

        // when
        const actual = underTest.getSortType(sortByName);

        // then
        expect(sortTypes.ASC ).toEqual( actual );
    });
});