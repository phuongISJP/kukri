import { inject, TestBed } from '@angular/core/testing';
import { ViewportScroller } from "@angular/common";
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
import { AffiliatedCampaignsComponent } from "../../../../../../app/";

class MockCampaignService {
    listAffiliatedCampaigns(siteId: number, keyword: string, selectedCategories: string,
        selectedCampaignTypes: string, selectedCampaignApplications: string,
        selectedCountries: string): Observable<Campaign[]> {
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

describe('AffiliatedCampaignsComponent', () => {
    let underTest: AffiliatedCampaignsComponent;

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

    beforeEach( inject( [CampaignService, SiteService, ActivatedRoute, Router, CreativeService, LocalStorageService, ViewportScroller],
        ( campaignService: CampaignService,
          siteService: SiteService,
          activatedRoute: ActivatedRoute,
          router: Router, creativeService: CreativeService, localStorageService: LocalStorageService,
          viewportScroller: ViewportScroller ) => {
            underTest = new AffiliatedCampaignsComponent(
                campaignService,
                siteService,
                activatedRoute,
                router,
                creativeService, localStorageService, viewportScroller );
        }
    ) );

    it( 'Method loadCampaigns SHOULD call correct methods and set values WHEN API call is successful', () => {
        // given
        spyOn( mockCampaignService, 'listAffiliatedCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );

        // when
        underTest.loadCampaigns();

        // then
        expect( underTest.startIndex).toBe(1);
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
        expect( underTest.startIndex).toBe(0);
        expect( underTest.campaigns.length).toBe(0);
        expect( underTest.hasMultipleCampaignGroup ).toBeFalsy();
        expect( underTest.selectedTabName ).toBe( campaignTabName.affiliated );
        expect( underTest.campaignTabDescription ).toBe( campaignTabDescription.affiliated );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
    });
});