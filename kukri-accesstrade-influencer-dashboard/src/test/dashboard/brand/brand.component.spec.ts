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
import { SiteService } from '../../../app/shared/services';
import { BrandDetails, CreativeDetails } from 'src/app/shared/models/creative';

export class MockLocation {
    back(): void { }
};

export class MockRouter {
    navigate(): void { }
};

class MockActivatedRoute {
    params: Observable<Params> = null;
};

class MockCampaignService {
    getCampaignsAvailableForInfluencer(): Observable<any> { return null; }
}

class MockCreativeService {
    getCreativesAvailableForInfluencers(): Observable<any> { return null; }
}

class MockSiteService {
    getCurrentSiteId(): string { return null; };
};

describe('BrandComponent', () => {
    let underTest: BrandComponent;
    const mockLocation: MockLocation = new MockLocation();
    let mockRouter: MockRouter = new MockRouter();
    let mockActivatedRoute: MockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService: MockCampaignService = new MockCampaignService();
    const mockCreativeService: MockCreativeService = new MockCreativeService();
    const mockSiteService = new MockSiteService();

    beforeEach(() => {
        mockActivatedRoute = {
            'params': Observable.from([{ 'categoryName': 'e-commerce', 'brand': 'NaiinBooks' }])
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
            ]
        });
    });

    beforeEach(inject([Location, Router, ActivatedRoute, SiteService, CreativeService, CampaignService],
        (location: Location, router: Router, route: ActivatedRoute, siteService: SiteService,
            creativeService: CreativeService, campaignService: CampaignService) => {
            underTest = new BrandComponent(location, router, route, siteService,
                creativeService, campaignService);
        }));

    it('Method ngOnInit SHOULD set correct values WHEN API call is successful', () => {
        //given
        const brand1: Brand = new Brand();
        brand1.name = ('NaiinBooks');
        brand1.imageUrl = 'abc';
        const brands = [brand1];
        const categoryDetails = { 'E-Commerce': brands }
        const creative: CreativeDetails = new CreativeDetails();
        const creatives = [creative];
        const brandDetails: BrandDetails = { 'brandName': 'NaiinBooks', 'creatives': creatives }
        const brandsDetails = [brandDetails];

        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(2);
        spyOn(mockCampaignService, 'getCampaignsAvailableForInfluencer').and.returnValue(Observable.of(categoryDetails));
        spyOn(mockCreativeService, 'getCreativesAvailableForInfluencers').and.returnValue(Observable.of(brandsDetails));
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();

        const expectedBrands = brands;
        const expectedCreatives = creatives;
        const expectedCurrentBrandImg = brand1.imageUrl;
        // when
        underTest.ngOnInit();

        // then
        expect(expectedBrands).toEqual(underTest.brands);
        expect(expectedCreatives).toEqual(underTest.creatives);
        expect(expectedCurrentBrandImg).toEqual(underTest.currentBrandImg);
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
    });

    it('Method getCreativesAvailableForInfluencers SHOULD set correct creatives WHEN API call is successful', () => {
        //given
        const creative: CreativeDetails = new CreativeDetails();
        const creatives = [creative];
        const brandDetails: BrandDetails = { 'brandName': 'NaiinBooks', 'creatives': creatives }
        const brandsDetails = [brandDetails];

        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(2);
        spyOn(mockCreativeService, 'getCreativesAvailableForInfluencers').and.returnValue(Observable.of(brandsDetails));
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        underTest.currentBrandName = 'NaiinBooks';

        const expectedCreatives = creatives;

        // when
        underTest.getCreativesAvailableForInfluencers();

        // then
        expect(expectedCreatives).toEqual(underTest.creatives);
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
    });

    it('Method getCreativesAvailableForInfluencers SHOULD set empty creatives WHEN API call is no data found', () => {
        //given
        const brandDetails: BrandDetails = new BrandDetails();
        brandDetails.creatives = [];
        const brandsDetails = [brandDetails];

        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(2);
        spyOn(mockCreativeService, 'getCreativesAvailableForInfluencers').and.returnValue(Observable.of(brandsDetails));
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        underTest.currentBrandName = 'NaiinBooks';

        const expectedCreatives = [];

        // when
        underTest.getCreativesAvailableForInfluencers();

        // then
        expect(expectedCreatives).toEqual(underTest.creatives);
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
    });

    it('Method getCampaignsAvailableForInfluencer SHOULD set correct brands and currentBrandImg WHEN API call is successful and currentCategoryName is e-commerce', () => {
        //given
        const brand1: Brand = new Brand();
        brand1.name = ('NaiinBooks');
        brand1.imageUrl = 'abc';
        const brands = [brand1];
        const categoryDetails = { 'E-Commerce': brands }

        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(2);
        spyOn(mockCampaignService, 'getCampaignsAvailableForInfluencer').and.returnValue(Observable.of(categoryDetails));
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        underTest.currentBrandName = 'NaiinBooks';
        underTest.currentCategoryName = 'e-commerce'

        const expectedBrands = brands;
        const expectedCurrentBrandImg = brand1.imageUrl;

        // when
        underTest.getCampaignsAvailableForInfluencer();

        // then
        expect(expectedBrands).toEqual(underTest.brands);
        expect(expectedCurrentBrandImg).toEqual(underTest.currentBrandImg);
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
    });

    it('Method getCampaignsAvailableForInfluencer SHOULD set correct brands and currentBrandImg WHEN API call is successful and currentCategoryName is financial', () => {
        //given
        const brand1: Brand = new Brand();
        brand1.name = ('NaiinBooks');
        brand1.imageUrl = 'abc';
        const brands = [brand1];
        const categoryDetails = { 'Financial': brands }

        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(2);
        spyOn(mockCampaignService, 'getCampaignsAvailableForInfluencer').and.returnValue(Observable.of(categoryDetails));
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        underTest.currentBrandName = 'NaiinBooks';
        underTest.currentCategoryName = 'financial'

        const expectedBrands = brands;
        const expectedCurrentBrandImg = brand1.imageUrl;

        // when
        underTest.getCampaignsAvailableForInfluencer();

        // then
        expect(expectedBrands).toEqual(underTest.brands);
        expect(expectedCurrentBrandImg).toEqual(underTest.currentBrandImg);
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
    });

    it('Method getCampaignsAvailableForInfluencer SHOULD set correct brands and currentBrandImg WHEN API call is successful and currentCategoryName is others', () => {
        //given
        const brand1: Brand = new Brand();
        brand1.name = ('NaiinBooks');
        brand1.imageUrl = 'abc';
        const brands = [brand1];
        const categoryDetails = { 'Others': brands }

        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(2);
        spyOn(mockCampaignService, 'getCampaignsAvailableForInfluencer').and.returnValue(Observable.of(categoryDetails));
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        underTest.currentBrandName = 'NaiinBooks';
        underTest.currentCategoryName = 'others'

        const expectedBrands = brands;
        const expectedCurrentBrandImg = brand1.imageUrl;

        // when
        underTest.getCampaignsAvailableForInfluencer();

        // then
        expect(expectedBrands).toEqual(underTest.brands);
        expect(expectedCurrentBrandImg).toEqual(underTest.currentBrandImg);
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
    });
});