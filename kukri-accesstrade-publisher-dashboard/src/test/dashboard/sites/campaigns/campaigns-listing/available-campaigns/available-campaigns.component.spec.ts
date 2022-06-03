import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import {
    Campaign,
    CampaignService,
    campaignTabDescription,
    campaignTabName,
    CreativeService,
    Item,
    LocalStorageService,
    SiteService
} from 'src/app';
import { AvailableCampaignsComponent } from '../../../../../../app';

class MockCampaignService {
    listUnaffiliatedCampaigns( siteId: number, keyword: string, selectedCategories: Item[],
        selectedCampaignTypes: Item[], selectedCountries: Item[] ): Observable<any> {
        return null;
    }
}

class MockSiteService {
}

class MockRouter {
}

export class MockActivatedRoute {
}

export class MockLocalStorageService {
}

export class MockCreativeService {
}

describe('AvailableCampaignsComponent', () => {
    let underTest: AvailableCampaignsComponent;

    const mockCampaignService = new MockCampaignService();
    const mockSiteService = new MockSiteService();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockRouter = new MockRouter();
    const mockLocalStorageService = new MockLocalStorageService();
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
                    { provide: LocalStorageService, useValue: mockLocalStorageService },
                ]
            });
        });

    beforeEach( inject( [CampaignService, SiteService, ActivatedRoute, Router, CreativeService, LocalStorageService],
        ( campaignService: CampaignService,
          siteService: SiteService,
          activatedRoute: ActivatedRoute,
          router: Router, creativeService: CreativeService, localStorageService: LocalStorageService ) => {
            underTest = new AvailableCampaignsComponent(
                campaignService,
                siteService,
                activatedRoute,
                router,
                creativeService, localStorageService );
        }
    ) );

    it( 'Method loadCampaigns SHOULD call correct methods and set values WHEN API call is successful', () => {
        // given
        let campaigns:any = {};
        campaigns.content = expectedCampaigns;
        spyOn( mockCampaignService, 'listUnaffiliatedCampaigns' ).and.returnValue( Observable.of( campaigns ) );

        // when
        underTest.loadCampaigns();

        // then
        expect( underTest.campaigns ).toEqual( expectedCampaigns );
        expect( underTest.hasMultipleCampaignGroup ).toBeFalsy();
        expect( underTest.selectedTabName ).toBe( campaignTabName.available );
        expect( underTest.campaignTabDescription ).toBe( campaignTabDescription.available );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
    });

    it( 'Method loadCampaigns SHOULD set true on failed WHEN error occurred', () => {
        // given
        const error = new Error();

        spyOn( mockCampaignService, 'listUnaffiliatedCampaigns' ).and.returnValue( Observable.throw( error ) );

        // when
        underTest.loadCampaigns();

        // then
        expect( underTest.hasMultipleCampaignGroup ).toBeFalsy();
        expect( underTest.selectedTabName ).toBe( campaignTabName.available );
        expect( underTest.campaignTabDescription ).toBe( campaignTabDescription.available );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
    });
});