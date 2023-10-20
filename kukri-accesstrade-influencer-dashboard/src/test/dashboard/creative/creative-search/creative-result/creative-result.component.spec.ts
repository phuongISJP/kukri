import {fakeAsync, inject, TestBed, tick} from '@angular/core/testing';
import {ActivatedRoute, Params, Router} from '@angular/router';
import {BehaviorSubject, Observable, of} from 'rxjs';
import {
    CacheService,
    CampaignService,
    CreativeSearchCacheData,
    CreativeService,
    CreativeSummary,
    ScrollCacheData,
    SiteService
} from 'src/app';
import {
    CreativeResultComponent
} from 'src/app/dashboard/creative/creative-search/creative-result/creative-result.component';

class MockCreativeService{
    findCreatives(keyword: string, brand: string, campaignCategoryType: string, size: number = 10): Observable<CreativeSummary[]> {
        return of();
    }
}

class MockCampaignService {
    campaignsByBrand = new BehaviorSubject([]);
    getCampaignsAvailableForInfluencer(siteId: string): Observable<any> {
        return of([{id:1, name:"name1", imageUrl:"imagrUrl1"}, {id:2, name:"name2", imageUrl:"imagrUrl2"}]);
    }
}

class MockSiteService {
    getCurrentSiteId(): string {
        return "1";
    }
}

class MockRouter {
    navigateByUrl(...params : any): Promise<boolean> { return Promise.resolve(true); }
}

class MockActivatedRoute {
    params: Observable<Params> = null;
    queryParams: Observable<Params> = null;
};

class MockCacheService {
    set(key: string, value: any): void {};
    pop(key: string): any { return null };
    has(key: string): boolean { return false };
}

describe( 'CreativeResultComponent', () => {
    let underTest: CreativeResultComponent;
    let mockCreativeService = new MockCreativeService();
    let mockCampaignService = new MockCampaignService();
    let mockSiteService = new MockSiteService();
    let mockRouter = new MockRouter();
    let mockActivatedRoute = new MockActivatedRoute();
    let mockCacheService = new MockCacheService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CacheService, useValue: mockCacheService }
            ]
        });
    });

    beforeEach( inject( [CreativeService, CampaignService, SiteService, Router, ActivatedRoute, CacheService],
        ( creativeService: CreativeService,
            campaignService: CampaignService,
            siteService: SiteService, router: Router, activatedRoute: ActivatedRoute, mockCacheService: CacheService ) => {
            underTest = new CreativeResultComponent( creativeService, campaignService, siteService, router, activatedRoute, mockCacheService );
    }) );

    it( 'Method findData SHOULD call cache method WHEN creative search has cache', () => {
        // given
        spyOn(mockCacheService, 'has').and.returnValue(true);
        spyOn(underTest, 'findCacheCreativeData').and.stub();
        spyOn(underTest, 'findCreativeData').and.stub();

        // when
        underTest.findData();

        // then
        expect(underTest.findCacheCreativeData).toHaveBeenCalled();
        expect(underTest.findCreativeData).not.toHaveBeenCalled();
    });

    it( 'Method findData SHOULD call no cache method WHEN creative search has not cache', () => {
        // given
        spyOn(mockCacheService, 'has').and.returnValue(false);
        spyOn(underTest, 'findCacheCreativeData').and.stub();
        spyOn(underTest, 'findCreativeData').and.stub();

        // when
        underTest.findData();

        // then
        expect(underTest.findCacheCreativeData).not.toHaveBeenCalled();
        expect(underTest.findCreativeData).toHaveBeenCalled();
    });

    it( 'Method findCacheCreativeData SHOULD set correct data WHEN called', () => {
        // given
        const creativeSummaries = [new CreativeSummary()];
        const brands = new Map();
        const creativeSearchCacheData = new CreativeSearchCacheData(creativeSummaries, brands);
        const scrollY = 100;
        const scrollCacheData = new ScrollCacheData(creativeSearchCacheData, scrollY);
        spyOn(underTest, 'initScript').and.stub();
        spyOn(underTest, 'scrollTo').and.stub();
        spyOn(mockCacheService, 'pop').and.returnValue(scrollCacheData);

        // when
        underTest.findCacheCreativeData();

        // then
        expect(underTest.creativeSummaries).toBe(creativeSummaries);
        expect(underTest.brands).toBe(brands);
        expect(underTest.isNoResult).toBeFalsy();
        expect(underTest.scrollTo).toHaveBeenCalledWith(scrollY);
    });

    it( 'Method findCreativeData SHOULD find correct data WHEN called', fakeAsync(() => {
        // given
        underTest.selectedCampaignCategoryType = "Others";
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        let creativeSummaries = [{brandName:"name1", creatives:[{documentId:"c_123", groupName:"groupName", groupDescription:"groupDescription", imageUrl: "imageUrl", brandLogoUrl: "brandLogoUrl"}]}];
        spyOn( mockCreativeService, 'findCreatives' ).and.returnValue(of(creativeSummaries));
        let campaigns = {"Others" : [{id:1, name:"name1", imageUrl:"imageUrl1"},{id:2, name:"name2", imageUrl:"imageUrl2"}]};
        spyOn( mockCampaignService, 'getCampaignsAvailableForInfluencer' ).and.returnValue(of(campaigns));
        spyOn( underTest, 'initScript' ).and.stub();
        spyOn( mockCampaignService.campaignsByBrand, 'next' ).and.stub();

        // when
        underTest.findCreativeData();
        tick();

        // then
        expect( underTest.creativeSummaries ).toBe( creativeSummaries );
        expect( underTest.brands.get("name1") ).toEqual( "imageUrl1" );
        expect( underTest.brands.get("name2") ).toEqual( "imageUrl2" );
    }));
    
    it( 'Method back SHOULD navigate to correct url WHEN called', () => {
        // given
        spyOn( mockRouter, 'navigateByUrl' ).and.stub();
        underTest.categoryByPath = "orthers";

        // when
        underTest.back();

        // then
        expect( mockRouter.navigateByUrl ).toHaveBeenCalledWith('/dashboard/orthers');
    });
});
