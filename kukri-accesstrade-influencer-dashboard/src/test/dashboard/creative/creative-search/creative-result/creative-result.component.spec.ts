import { TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { CampaignService, CreativeService, CreativeSummary, SiteService } from 'src/app';
import { CreativeResultComponent } from 'src/app/dashboard/creative/creative-search/creative-result/creative-result.component';
import { CreativeSearchComponent } from 'src/app/dashboard/creative/creative-search/creative-search.component';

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

describe( 'CreativeResultComponent', () => {
    let underTest: CreativeResultComponent;
    let mockCreativeService = new MockCreativeService();
    let mockCampaignService = new MockCampaignService();
    let mockSiteService = new MockSiteService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService },
            ]
        });
    });

    beforeEach( inject( [CreativeService, CampaignService, SiteService],
        ( creativeService: CreativeService,
            campaignService: CampaignService,
            siteService: SiteService ) => {
            underTest = new CreativeResultComponent( creativeService, campaignService, siteService );
    }) );

    it( 'Method findData SHOULD find correct data WHEN called', () => {
        // given
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        let creativeSummaries = [{brandName:"name1", creatives:[{id:1, groupName:"groupName", groupDescription:"groupDescription", imageUrl: "imageUrl"}]}];
        spyOn( mockCreativeService, 'findCreatives' ).and.returnValue(of(creativeSummaries));
        let campaigns = [{id:1, name:"name1", imageUrl:"imageUrl1"}, {id:2, name:"name2", imageUrl:"imageUrl2"}];
        spyOn( mockCampaignService, 'getCampaignsAvailableForInfluencer' ).and.returnValue(of(campaigns));

        // when
        underTest.findData();

        // then
        expect( underTest.creativeSummaries ).toBe( creativeSummaries );
        expect( underTest.brands.get("name1") ).toEqual( "imageUrl1" );
        expect( underTest.brands.get("name2") ).toEqual( "imageUrl2" );
    });
});
