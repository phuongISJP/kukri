import { TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { Observable, of } from 'rxjs';
import { CampaignService, CreativeService, CreativeSummary, SiteService } from 'src/app';
import { CreativeResultComponent } from 'src/app/dashboard/creative/creative-search/creative-result/creative-result.component';

class MockCreativeService{
    findCreatives(keyword: string, brand: string, campaignCategoryType: string, size: number = 10): Observable<CreativeSummary[]> {
        return of();
    }
}

class MockCampaignService {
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
    navigateByUrl(): Promise<boolean> { return Promise.resolve(true); }
}

class MockActivatedRoute {
    params: Observable<Params> = null;
    queryParams: Observable<Params> = null;
};

describe( 'CreativeResultComponent', () => {
    let underTest: CreativeResultComponent;
    let mockCreativeService = new MockCreativeService();
    let mockCampaignService = new MockCampaignService();
    let mockSiteService = new MockSiteService();
    let mockRouter = new MockRouter();
    let mockActivatedRoute = new MockActivatedRoute();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
            ]
        });
    });

    beforeEach( inject( [CreativeService, CampaignService, SiteService, Router, ActivatedRoute],
        ( creativeService: CreativeService,
            campaignService: CampaignService,
            siteService: SiteService, router: Router, activatedRoute: ActivatedRoute ) => {
            underTest = new CreativeResultComponent( creativeService, campaignService, siteService, router, activatedRoute );
    }) );

    it( 'Method findData SHOULD find correct data WHEN called', fakeAsync(() => {
        // given
        underTest.selectedCampaignCategoryType = "Others";
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        let creativeSummaries = [{brandName:"name1", creatives:[{documentId:"c_123", groupName:"groupName", groupDescription:"groupDescription", imageUrl: "imageUrl"}]}];
        spyOn( mockCreativeService, 'findCreatives' ).and.returnValue(of(creativeSummaries));
        let campaigns = {"Others" : [{id:1, name:"name1", imageUrl:"imageUrl1"},{id:2, name:"name2", imageUrl:"imageUrl2"}]};
        spyOn( mockCampaignService, 'getCampaignsAvailableForInfluencer' ).and.returnValue(of(campaigns));
        spyOn( underTest, 'initScript' ).and.stub();
        
        // when
        underTest.findData();
        tick();

        // then
        expect( underTest.creativeSummaries ).toBe( creativeSummaries );
        expect( underTest.brands.get("name1") ).toEqual( "imageUrl1" );
        expect( underTest.brands.get("name2") ).toEqual( "imageUrl2" );
    }));

    it( 'Method redirectBrand SHOULD navigate correct url WHEN called', () => {
        // given
        spyOn( mockRouter, 'navigateByUrl' ).and.stub();
        underTest.selectedCampaignCategoryType = "Others";

        // when
        underTest.redirectBrand('nike');

        // then
        expect( mockRouter.navigateByUrl ).toHaveBeenCalledWith('/dashboard/others/brand-details?brand=nike');
    });

    it( 'Method redirectCreative SHOULD navigate correct url WHEN called', () => {
        // given
        spyOn( mockRouter, 'navigateByUrl' ).and.stub();
        underTest.selectedCampaignCategoryType = "Others";

        // when
        underTest.redirectCreative("c_123");

        // then
        expect( mockRouter.navigateByUrl ).toHaveBeenCalledWith('/dashboard/details/c_123');
    });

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
