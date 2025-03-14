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
    SiteService
} from 'src/app';
import { AppliedCampaignsComponent } from '../../../../../../app';
import {
    loadListAppliedCampaigns
} from '../../../../../../app/store/actions/campaigns.actions';
import { Store } from '@ngrx/store';
import { AppState } from '../../../../../../app/store/app.state';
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

export class MockStore {
    dispatch() {
    }

    select() {
    }
}

class MockPublisherAccountService {
    getCurrency(): Observable<any> {
        return of (null)
    }
}

describe( 'AppliedCampaignsComponent', () => {
    let underTest: AppliedCampaignsComponent;

    const mockCampaignService = new MockCampaignService();
    const mockSiteService = new MockSiteService();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockRouter = new MockRouter();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockCreativeService = new MockCreativeService();
    const mockStore = new MockStore();
    const mockPublisherAccountService = new MockPublisherAccountService();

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
                { provide: PublisherAccountService, useValue: mockPublisherAccountService }
            ]
        } );
    } );

    beforeEach( inject( [CampaignService, SiteService, ActivatedRoute, Router, CreativeService, LocalStorageService, ViewportScroller, Store, PublisherAccountService],
        ( campaignService: CampaignService,
          siteService: SiteService,
          activatedRoute: ActivatedRoute,
          router: Router, creativeService: CreativeService, localStorageService: LocalStorageService,
          viewportScroller: ViewportScroller, store: Store<AppState>, publisherAccountService: PublisherAccountService ) => {
            underTest = new AppliedCampaignsComponent(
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
        underTest.conditions = new FindCampaignListRequest( 105, 'test', '25', 'sales', 'name', 'ID' );
        spyOn( mockStore, 'dispatch' ).and.stub();

        // when
        underTest.loadCampaigns(false);

        // then
        expect( underTest.hasMultipleCampaignGroup ).toBeFalsy();
        expect( underTest.selectedTabName ).toBe( campaignTabName.applied );
        expect( underTest.campaignTabDescription ).toBe( campaignTabDescription.applied );
        expect( mockStore.dispatch ).toHaveBeenCalledWith(
            loadListAppliedCampaigns( new CampaignListPayload( underTest.conditions, false ) ) );
    } );
} );
