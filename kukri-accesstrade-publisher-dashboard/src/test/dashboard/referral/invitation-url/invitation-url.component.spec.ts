import { BehaviorSubject, Observable, of, throwError } from "rxjs";
import {
    Campaign,
    CampaignService,
    CampaignTabService,
    InvitationUrlComponent,
    PagesService,
    PublisherAccountService,
    ReferralService,
    SiteService
} from "../../../../app";
import { inject, TestBed } from "@angular/core/testing";
import { Router } from "@angular/router";
import { AppState } from "../../../../app/store/app.state";
import { Store } from "@ngrx/store";


class MockReferralService {
    findReferralCampaignId() {};
}

class MockCampaignService {
    getCampaignDetails() {};
    isAffiliated() {};
}

class MockCampaignTabService {
    selectedCampaign: Observable<any> = of("");
    closedTabs: Observable<any> = of("");
}

class MockSiteService {
    getCurrentSiteId():string {
        return '';
    };
}

class MockPublisherAccountService {
    getCurrency(): Observable<any> {
        return of (null)
    }
}

class MockRouter {}

class MockPagesService {
    pageTitle: BehaviorSubject<any> = new BehaviorSubject<any>( null );
}

class MockStore {
    select( key: string ) { return null; }
}

describe( 'InvitationUrlComponent Test', () => {
    let underTest: InvitationUrlComponent;
    const mockReferralService = new MockReferralService();
    const mockCampaignService = new MockCampaignService();
    const mockCampaignTabService = new MockCampaignTabService();
    const mockSiteService = new MockSiteService();
    const mockRouter = new MockRouter();
    const mockPagesService = new MockPagesService();
    const mockStore = new MockStore();

    const currentSiteId = 10;
    const referralCampaignId = 100;
    const campaignId = 123;
    const campaignName: string = 'campaignName';
    const campaign: Campaign = new Campaign(campaignId, campaignName);
    const error = new Error();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ReferralService, useValue: mockReferralService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: CampaignTabService, useValue: mockCampaignTabService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: Router, useValue: mockRouter },
                { provide: PagesService, useValue: mockPagesService},
                { provide: Store, useValue: mockStore }
            ]
        } );
    } );

    beforeEach( inject( [
            ReferralService,
            CampaignService,
            CampaignTabService,
            SiteService,
            Router,
            PagesService,
            Store],
        (
            referralService: ReferralService,
            campaignService: CampaignService,
            campaignTabService: CampaignTabService,
            siteService: SiteService,
            router: Router,
            pagesService: PagesService,
            store: Store<AppState>
        ) => {
            underTest = new InvitationUrlComponent(
                referralService,
                campaignService,
                campaignTabService,
                siteService,
                router,
                pagesService,
                store );
            mockPagesService.pageTitle.next( 'Invitation URL' );
        } ) );

    it( 'Method ngOnInit SHOULD set correct values and call correct methods WHEN finding referral campaign id and finding referral campaign is success', () => {
        // given
        campaign.campaignStatus = 'RUNNING';
        spyOn(underTest, 'initSubscription').and.stub();
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(currentSiteId);
        spyOn(mockReferralService, 'findReferralCampaignId').and.returnValue(of(referralCampaignId));
        spyOn(mockCampaignService, 'getCampaignDetails').and.returnValue(of(campaign));
        spyOn(underTest, 'showCampaign').and.stub();
        spyOn(underTest, 'setCurrency').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.campaign).toEqual(campaign);
        expect(underTest.isError).toBeFalsy();
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.initSubscription).toHaveBeenCalled();
        expect(underTest.showCampaign).toHaveBeenCalledWith(campaignId, campaignName);
        expect(underTest.setCurrency).toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD set correct values and call correct methods WHEN finding referral campaign is error', () => {
        // given
        spyOn(underTest, 'initSubscription').and.stub();
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(currentSiteId);
        spyOn(mockReferralService, 'findReferralCampaignId').and.returnValue(throwError(()=>error));
        spyOn(mockCampaignService, 'getCampaignDetails').and.stub();
        spyOn(underTest, 'showCampaign').and.stub();
        spyOn(underTest, 'setCurrency').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.isError).toBeTruthy();
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.initSubscription).toHaveBeenCalled();
        expect(mockCampaignService.getCampaignDetails).not.toHaveBeenCalled();
        expect(underTest.showCampaign).not.toHaveBeenCalled();
        expect(underTest.setCurrency).toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD set correct values and call correct methods WHEN finding campaign is error', () => {
        // given
        spyOn(underTest, 'initSubscription').and.stub();
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(currentSiteId);
        spyOn(mockReferralService, 'findReferralCampaignId').and.returnValue(of(referralCampaignId));
        spyOn(mockCampaignService, 'getCampaignDetails').and.returnValue(throwError(()=>error));
        spyOn(underTest, 'showCampaign').and.stub();
        spyOn(underTest, 'setCurrency').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.isError).toBeTruthy();
        expect(underTest.initSubscription).toHaveBeenCalled();
        expect(underTest.showCampaign).not.toHaveBeenCalled();
        expect(underTest.setCurrency).toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD set correct values and call correct methods WHEN campaign is not running status', () => {
        // given
        campaign.campaignStatus = 'PAUSED';
        spyOn(underTest, 'initSubscription').and.stub();
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(currentSiteId);
        spyOn(mockReferralService, 'findReferralCampaignId').and.returnValue(of(referralCampaignId));
        spyOn(mockCampaignService, 'getCampaignDetails').and.returnValue(of(campaign));
        spyOn(underTest, 'showCampaign').and.stub();
        spyOn(underTest, 'setCurrency').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.isError).toBeFalsy();
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.initSubscription).toHaveBeenCalled();
        expect(underTest.showCampaign).not.toHaveBeenCalled();
        expect(underTest.setCurrency).toHaveBeenCalled();
    });

    it( 'Method setCurrency SHOULD call API and set currency code WHEN called', () => {
        // given
        const currencyCode: string = 'SGD';
        spyOn( mockStore, 'select' ).and.returnValue( of( currencyCode ) );

        // when
        underTest.setCurrency();

        // then
        expect( currencyCode ).toBe( underTest.currencyCode );
    });
} );
