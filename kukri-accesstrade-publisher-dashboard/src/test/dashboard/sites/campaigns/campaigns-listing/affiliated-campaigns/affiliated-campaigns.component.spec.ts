import { TestBed, inject } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';
import { CampaignService, SiteService, CreativeService } from 'src/app';
import { Campaign, CampaignGroup, campaignTabDescription, campaignTabName, campaignGroupName, Item } from 'src/app';
import { AffiliatedCampaignsComponent } from '../../../../../../app';

class MockCampaignService {
    listAffiliatedCampaigns( siteId: number, keyword: string, selectedCategories: Item[],
        selectedCampaignTypes: Item[], selectedCountries: Item[] ): Observable<Campaign[]> {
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

describe('AffiliatedCampaignsComponent', () => {
    let underTest: AffiliatedCampaignsComponent;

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
                underTest = new AffiliatedCampaignsComponent(
                    campaignService,
                    siteService,
                    activatedRoute,
                    router,
                    creativeService);
                }
    ) );

    it( 'Method loadCampaigns SHOULD call correct methods and set values WHEN API call is successful', () => {
        // given
        spyOn( mockCampaignService, 'listAffiliatedCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );

        // when
        underTest.loadCampaigns();

        // then
        expect( underTest.campaigns ).toEqual( expectedCampaigns );
        expect( underTest.hasMultipleCampaignGroup ).toBeFalsy();
        expect( underTest.selectedTabName ).toBe( campaignTabName.affiliated );
        expect( underTest.campaignTabDescription ).toBe( campaignTabDescription.affiliated );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
    });

    it( 'Method loadCampaigns SHOULD set true on failed WHEN error occurred', () => {
        // given
        const error = new Error();

        spyOn( mockCampaignService, 'listAffiliatedCampaigns' ).and.returnValue( Observable.throw( error ) );

        // when
        underTest.loadCampaigns();

        // then
        expect( underTest.hasMultipleCampaignGroup ).toBeFalsy()
        expect( underTest.selectedTabName ).toBe( campaignTabName.affiliated );
        expect( underTest.campaignTabDescription ).toBe( campaignTabDescription.affiliated );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
    });
});