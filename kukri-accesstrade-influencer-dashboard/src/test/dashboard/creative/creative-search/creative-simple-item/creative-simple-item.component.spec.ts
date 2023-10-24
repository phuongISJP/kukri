import {inject, TestBed} from '@angular/core/testing';
import {Router} from '@angular/router';
import {
    CacheService,
    CampaignsByBrand,
    CampaignService,
    CreativeSearchCacheData,
    CreativeSummary,
    ScrollCacheData
} from 'src/app';
import {
    CreativeSingleItemComponent
} from 'src/app/dashboard/creative/creative-search/creative-single-item/creative-single-item.component';
import {BehaviorSubject, Observable, of} from 'rxjs';

class MockRouter {
    navigateByUrl(...params): Promise<boolean> {
        return Promise.resolve(true);
    }
}

class MockCacheService {
    set(key: string, value: any): void {
    };

    pop(key: string): any {
        return null
    };

    has(key: string): boolean {
        return false
    };
}

class MockCampaignService {
    campaignsByBrand: BehaviorSubject<CampaignsByBrand[]> = new BehaviorSubject(null);
    campaignsByBrand$: Observable<CampaignsByBrand[]> = this.campaignsByBrand.asObservable();
}

describe('CreativeSingleItemComponent Test', () => {
    let underTest: CreativeSingleItemComponent;
    let mockRouter = new MockRouter();
    let mockCacheService = new MockCacheService();
    let mockCampaignService = new MockCampaignService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: Router, useValue: mockRouter},
                {provide: CacheService, useValue: mockCacheService},
                {provide: CampaignService, useValue: mockCampaignService},
            ]
        });
    });

    beforeEach(inject([Router, CacheService],
        (router: Router, cacheService: CacheService, campaignService: CampaignService) => {
            underTest = new CreativeSingleItemComponent(router, cacheService, campaignService);
        }));

    it('Method ngOnInit SHOULD call findCreativeData WHEN called', () => {
        // given
        spyOn(underTest, 'findCreativeData').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.findCreativeData).toHaveBeenCalled();
    });

    it('Method redirectBrand SHOULD navigate correct url WHEN called', () => {
        // given
        spyOn(mockRouter, 'navigateByUrl').and.stub();
        spyOn(underTest, 'setScrollCacheData').and.stub();
        underTest.selectedCampaignCategoryType = "Others";

        // when
        underTest.redirectBrand('nike');

        // then
        expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/dashboard/others/brand-details?brand=nike');
    });

    it('Method redirectCreative SHOULD navigate correct url WHEN called', () => {
        // given
        spyOn(mockRouter, 'navigateByUrl').and.stub();
        spyOn(underTest, 'setScrollCacheData').and.stub();
        underTest.selectedCampaignCategoryType = "Others";

        // when
        underTest.redirectCreative("c_123");

        // then
        expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/dashboard/details/c_123');
    });

    it('Method setScrollCacheData SHOULD set correct data WHEN called', () => {
        // given
        const brands = new Map();
        const creativeSummaries = [new CreativeSummary()];
        underTest.brands = brands;
        underTest.creativeSummaries = creativeSummaries;
        const scrollY = 150;
        spyOn(underTest, 'getScrollY').and.returnValue(scrollY);
        spyOn(mockCacheService, 'set').and.stub();
        const creativeSearchCacheData: CreativeSearchCacheData = new CreativeSearchCacheData(creativeSummaries, brands);
        const scrollCacheData: ScrollCacheData = new ScrollCacheData(creativeSearchCacheData, scrollY);

        // when
        underTest.setScrollCacheData();

        // then
        expect(mockCacheService.set).toHaveBeenCalledWith('creativeSearch', scrollCacheData);
    });

    it('Method details SHOULD navigate to creative detail WHEN called', () => {
        // given
        const campaignId = 123;
        const brandName = "nike";
        spyOn(mockRouter, 'navigateByUrl').and.stub();
        spyOn(underTest, 'getCampaignId').and.returnValue(campaignId);

        // when
        underTest.details(brandName);

        // then
        expect(underTest.getCampaignId).toHaveBeenCalledWith(brandName);
        expect(underTest.campaignId).toEqual(campaignId);
        expect(mockRouter.navigateByUrl).toHaveBeenCalledWith(`dashboard/${campaignId}/campaign-details`);
    });

    it('Method details SHOULD not navigate to creative detail WHEN campaignId undefined', () => {
        // given
        const brandName = "nike";
        spyOn(mockRouter, 'navigateByUrl').and.stub();
        spyOn(underTest, 'getCampaignId').and.returnValue(undefined);

        // when
        underTest.details(brandName);

        // then
        expect(underTest.getCampaignId).toHaveBeenCalledWith(brandName);
        expect(underTest.campaignId).toBeUndefined();
        expect(mockRouter.navigateByUrl).not.toHaveBeenCalled();
    });

    it('Method findCreativeData SHOULD set campaigns by branch correctly WHEN called', () => {
        // given
        const expectedData: CampaignsByBrand[] = [];
        spyOn(underTest, 'observableCampaignChange').and.returnValue(of(expectedData));

        // when
        underTest.findCreativeData();

        // then
        expect(underTest.campaignsByBrand).toEqual(expectedData);
    });

});
