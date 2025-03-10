import { inject, TestBed } from '@angular/core/testing';
import { ViewportScroller } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import {
    CampaignListPayload,
    CampaignService,
    campaignTabDescription,
    campaignTabName,
    CreativeService,
    FindCampaignListRequest,
    LocalStorageService,
    PublisherAccountService,
    refereeType,
    SiteService
} from 'src/app';
import { AffiliatedCampaignsComponent } from '../../../../../../app/';
import { Store } from '@ngrx/store';
import { AppState } from '../../../../../../app/store/app.state';
import { MockStore } from '../base-campaigns-listing.component.spec';
import {
    loadListAffiliatedCampaigns
} from '../../../../../../app/store/actions/campaigns.actions';
import { Observable, of } from "rxjs";

class MockCampaignService {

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

class MockPublisherAccountService {
    getCurrency(): Observable<any> {
        return of (null)
    }
}

describe( 'AffiliatedCampaignsComponent', () => {
    let underTest: AffiliatedCampaignsComponent;
    const mockCampaignService = new MockCampaignService();
    const mockSiteService = new MockSiteService();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockRouter = new MockRouter();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockCreativeService = new MockCreativeService();
    const mockStore = new MockStore();
    const mockPublisherAccountService = new MockPublisherAccountService()

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: Router, useValue: mockRouter },
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: Store, useValue: mockStore },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService}
            ]
        } );
    } );

    beforeEach( inject( [CampaignService,
            SiteService,
            ActivatedRoute,
            Router,
            CreativeService,
            LocalStorageService,
            ViewportScroller,
            Store, PublisherAccountService],
        ( campaignService: CampaignService,
          siteService: SiteService,
          activatedRoute: ActivatedRoute,
          router: Router,
          creativeService: CreativeService,
          localStorageService: LocalStorageService,
          viewportScroller: ViewportScroller,
          store: Store<AppState>, publisherAccountService: PublisherAccountService ) => {
            underTest = new AffiliatedCampaignsComponent(
                campaignService,
                siteService,
                activatedRoute,
                router,
                creativeService,
                localStorageService,
                viewportScroller,
                store, publisherAccountService );
        }
    ) );

    it( 'Method loadCampaigns SHOULD call correct methods WHEN component initial', () => {
        // given
        underTest.conditions = new FindCampaignListRequest( 106, 'test', '25', 'sales', 'name', 'ID' );
        spyOn( mockStore, 'dispatch' ).and.stub();

        // when
        underTest.loadCampaigns(false);

        // then
        expect( underTest.hasMultipleCampaignGroup ).toBeFalsy();
        expect( underTest.selectedTabName ).toBe( campaignTabName.affiliated );
        expect( underTest.campaignTabDescription ).toBe( campaignTabDescription.affiliated );
        expect( mockStore.dispatch ).toHaveBeenCalledWith(
            loadListAffiliatedCampaigns( new CampaignListPayload( underTest.conditions, false ) ) );
    } );
} );
