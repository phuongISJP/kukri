import { TestBed, inject } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';
import { CampaignService, SiteService, CreativeService } from 'src/app';
import { Campaign, CampaignGroup, campaignTabDescription, campaignTabName, campaignGroupName } from 'src/app';
import { RecommendedCampaignsComponent } from '../../../../../../app';

class MockCampaignService {
    listFeaturedCampaigns( siteId: number ): Observable<Campaign[]> {
        return null;
    }

    listFastestGrowingCampaigns( siteId: number ): Observable<Campaign[]> {
        return null;
    }

    listTopCampaigns( siteId: number ): Observable<Campaign[]> {
        return null;
    }
}

class MockSiteService {
}

class MockRouter {
}

export class MockActivatedRoute {
}

class MockCreativeService {
}

describe('RecommendedCampaignsComponent', () => {
    let underTest: RecommendedCampaignsComponent;

    const mockCampaignService = new MockCampaignService();
    const mockSiteService = new MockSiteService();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockRouter = new MockRouter();
    const mockCreativeService = new MockCreativeService();

    const campaignId = 15;
    const campaignName = "Test campaign";
    const expectedCampaigns: Campaign[] = [ new Campaign( campaignId, campaignName ) ];

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: Router, useValue: mockRouter },
                { provide: CreativeService, useValue: mockCreativeService },
            ]
        });
    });

    beforeEach( inject( [CampaignService, SiteService, ActivatedRoute, Router],
        ( campaignService: CampaignService,
            siteService: SiteService,
            activatedRoute: ActivatedRoute,
            router: Router,
            creativeService : CreativeService) => {
                underTest = new RecommendedCampaignsComponent(
                    campaignService,
                    siteService,
                    activatedRoute,
                    router,
                    creativeService);
                }
    ) );

    it( 'Method loadCampaigns SHOULD call correct methods and set values WHEN API call is successful', () => {
        // given
        spyOn( mockCampaignService, 'listFeaturedCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );
        spyOn( mockCampaignService, 'listFastestGrowingCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );
        spyOn( mockCampaignService, 'listTopCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );

        // when
        underTest.loadCampaigns();

        // then
        expect( underTest.recommendedCampaigns ).toEqual( [
            new CampaignGroup( campaignGroupName.featureCampaign, expectedCampaigns ),
            new CampaignGroup( campaignGroupName.fastestCampaign, expectedCampaigns ),
            new CampaignGroup( campaignGroupName.TopCampaign, expectedCampaigns )
        ] );
        expect( underTest.hasMultipleCampaignGroup ).toBeTruthy();
        expect( underTest.selectedTabName ).toBe( campaignTabName.recommended );
        expect( underTest.campaignTabDescription ).toBe( campaignTabDescription.available );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
    });

    it( 'Method loadCampaigns SHOULD set true on failed WHEN error occurred', () => {
        // given
        const error = new Error();

        spyOn( mockCampaignService, 'listFeaturedCampaigns' ).and.returnValue( Observable.throw( error ) );
        spyOn( mockCampaignService, 'listFastestGrowingCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );
        spyOn( mockCampaignService, 'listTopCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );

        // when
        underTest.loadCampaigns();

        // then
        expect( underTest.hasMultipleCampaignGroup ).toBeTruthy();
        expect( underTest.selectedTabName ).toBe( campaignTabName.recommended );
        expect( underTest.campaignTabDescription ).toBe( campaignTabDescription.available );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
    });
});