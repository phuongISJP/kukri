import { fakeAsync, inject, TestBed, tick } from '@angular/core/testing';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { ViewportScroller } from '@angular/common';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import {
    affiliationStatus,
    BaseCampaignsListingComponent,
    Campaign,
    CampaignCount,
    CampaignGroup,
    campaignGroupName,
    CampaignService,
    campaignTabName,
    CountCampaignSummariesRequest,
    CreativeService,
    FindCampaignListRequest,
    Item,
    LocalStorageService,
    PublisherAccountService,
    QuickLink,
    RecommendedCampaigns,
    SiteService,
    TextLink
} from 'src/app';
import { AppState } from '../../../../../app/store/app.state';
import { Store } from '@ngrx/store';
import {
    applyCampaign,
    countCampaignSummaries,
    setLoading
} from '../../../../../app/store/actions/campaigns.actions';
import {
    selectAffiliatedCampaigns,
    selectAppliedCampaigns,
    selectPausedCampaigns,
    selectRejectedCampaigns,
    selectTerminatedCampaigns,
    selectUnaffiliatedCampaigns
} from '../../../../../app/store/selectors/campaigns.selectors';

class MockCampaignService {
    latestCampaigns: BehaviorSubject<any> = new BehaviorSubject<any>( [] );
    latestCampaigns$ = this.latestCampaigns.asObservable();
}

class MockSiteService {
    getCurrentSiteId() {
    }
}

class MockRouter {
    navigate(): void {
    }

    createUrlTree(): void {
    }
}

export class MockActivatedRoute {
}

export class MockLocalStorageService {
}

export class MockCreativeService {
    getQuickLink( siteId: number, campaignId: number ): Observable<QuickLink> {
        return null;
    }

    listTextLinks( siteId: number, campaignId: number ): Observable<TextLink[]> {
        return null;
    }
}

export class MockStore {
    select( selector: any ) {
        return of( [] );
    }

    dispatch( action: any ) {
    }
}

class MockPublisherAccountService {
    getCurrency(): Observable<any> {
        return of (null)
    }
}

describe( 'BaseCampaignsListingComponent', () => {
    let underTest: BaseCampaignsListingComponent;

    const mockCampaignService = new MockCampaignService();
    const mockSiteService = new MockSiteService();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockRouter = new MockRouter();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockCreativeService = new MockCreativeService();
    const mockStore = new MockStore();
    const mockPublisherAccountService = new MockPublisherAccountService();

    const currentSiteId = 2;

    const campaignId = 15;
    const campaignName = 'Test campaign';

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

    beforeEach( inject( [
            CampaignService,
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
          router: Router, creativeService: CreativeService, localStorageService: LocalStorageService,
          viewportScroller: ViewportScroller, store: Store<AppState>, publisherAccountService: PublisherAccountService ) => {
            underTest = new BaseCampaignsListingComponent(
                campaignService,
                siteService,
                activatedRoute,
                router,
                creativeService, localStorageService, viewportScroller, store, publisherAccountService );
        }
    ) );

    it( 'Method ngOnInit SHOULD call correct methods and set values WHEN called', () => {
        // given
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );
        spyOn( underTest, 'getLatestCampaigns' ).and.stub();
        spyOn( underTest, 'handleQueryParams' ).and.stub();
        spyOn( underTest, 'handleRecommendedCampaigns' ).and.stub();
        spyOn( underTest, 'handleCampaignsTotalCount' ).and.stub();
        spyOn( underTest, 'handleCampaignsSelectors' ).and.stub();
        spyOn( underTest, 'handleAfterApplyCampaignSuccess' ).and.stub();
        spyOn( underTest, 'handleResponseStatus' ).and.stub();
        spyOn( underTest, 'getPublisherCurrency').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.siteId ).toBe( currentSiteId );
        expect( underTest.applyingCampaignIds ).toEqual( [] );
        expect( underTest.getLatestCampaigns ).toHaveBeenCalled();
        expect( underTest.handleQueryParams ).toHaveBeenCalled();
        expect( underTest.handleRecommendedCampaigns ).toHaveBeenCalled();
        expect( underTest.handleCampaignsTotalCount ).toHaveBeenCalled();
        expect( underTest.handleCampaignsSelectors ).toHaveBeenCalled();
        expect( underTest.handleAfterApplyCampaignSuccess ).toHaveBeenCalled();
        expect( underTest.handleResponseStatus ).toHaveBeenCalled();
        expect( underTest.getPublisherCurrency).toHaveBeenCalled();
    } );


    it( 'Method ngAfterViewChecked SHOULD set isFetchingMoreCampaigns to true and call loadCampaigns after 1 second if checkForceLoadCampaign and isForceLoadCampaign are true', fakeAsync( () => {
        // given
        spyOn( underTest, 'checkForceLoadCampaign' ).and.returnValue( true );
        underTest.isForceLoadCampaign = true;
        spyOn( underTest, 'loadCampaigns' ).and.stub();

        // when
        underTest.ngAfterViewChecked();

        // then
        expect( underTest.isFetchingMoreCampaigns ).toBeTruthy();
        tick( 1000 );
        expect( underTest.loadCampaigns ).toHaveBeenCalled();
        expect( underTest.isForceLoadCampaign ).toBeFalsy();
    } ) );

    it( 'Method ngAfterViewChecked SHOULD not call loadCampaigns if checkForceLoadCampaign is false', fakeAsync( () => {
        // given
        spyOn( underTest, 'checkForceLoadCampaign' ).and.returnValue( false );
        underTest.isForceLoadCampaign = true;
        spyOn( underTest, 'loadCampaigns' ).and.stub();

        // when
        underTest.ngAfterViewChecked();

        // then
        expect( underTest.isFetchingMoreCampaigns ).toBeFalsy();
        tick( 1000 );
        expect( underTest.loadCampaigns ).not.toHaveBeenCalled();
        expect( underTest.isForceLoadCampaign ).toBeTruthy();
    } ) );

    it( 'Method ngAfterViewChecked SHOULD not call loadCampaigns if isForceLoadCampaign is false', fakeAsync( () => {
        // given
        spyOn( underTest, 'checkForceLoadCampaign' ).and.returnValue( true );
        underTest.isForceLoadCampaign = false;
        spyOn( underTest, 'loadCampaigns' ).and.stub();

        // when
        underTest.ngAfterViewChecked();

        // then
        expect( underTest.isFetchingMoreCampaigns ).toBeFalsy();
        tick( 1000 );
        expect( underTest.loadCampaigns ).not.toHaveBeenCalled();
        expect( underTest.isForceLoadCampaign ).toBeFalsy();
    } ) );

    it( 'Method getLatestCampaign SHOULD set correct latest campaigns list WHEN called', () => {
        // given
        const campaign1: Campaign = new Campaign( 1, 'Campaign 1' );
        const campaign2: Campaign = new Campaign( 2, 'Campaign 2' );
        const campaigns: Campaign[] = [campaign1, campaign2];
        mockCampaignService.latestCampaigns$ = of( campaigns );

        // when
        underTest.getLatestCampaigns();

        // then
        expect( underTest.latestCampaigns ).toEqual( campaigns );
    } );

    it( 'Method setLatestCampaigns SHOULD set isLatest correctly for each campaign WHEN called', () => {
        // given
        let campaign1: Campaign = new Campaign( 1, 'Campaign 1');
        let campaign2: Campaign = new Campaign( 2, 'Campaign 2' );
        let campaign3: Campaign = new Campaign( 3, 'Campaign 3' );
        const campaigns: Campaign[] = [campaign1, campaign2, campaign3];
        campaigns[0].isLatest = true;
        campaigns[1].isLatest = false;
        campaigns[2].isLatest = true;
        underTest.latestCampaigns = [campaign1, campaign3];
        underTest.latestCampaigns.some(campaign => campaign.isLatest);

        // when
        underTest.setLatestCampaigns( campaigns );

        // then
        expect( campaigns[0].isLatest ).toBeTruthy();
        expect( campaigns[1].isLatest ).toBeFalsy()
        expect( campaigns[2].isLatest ).toBeTruthy()
    } );

    it( 'Method setLatestCampaigns SHOULD not set isLatest campaign WHEN not have any latest campaigns ', () => {
        // given
        let campaign1: Campaign = new Campaign( 1, 'Campaign 1' );
        let campaign2: Campaign = new Campaign( 2, 'Campaign 2' );
        let campaign3: Campaign = new Campaign( 3, 'Campaign 3' );
        const campaigns: Campaign[] = [campaign1, campaign2, campaign3];
        underTest.latestCampaigns = [];

        // when
        underTest.setLatestCampaigns( campaigns );

        // then
        expect( campaigns[0].isLatest ).toBeFalsy();
        expect( campaigns[1].isLatest ).toBeFalsy();
        expect( campaigns[2].isLatest ).toBeFalsy();
    } );

    it( 'Method handleCampaignsTotalCount SHOULD set totalCampaignCount and isCampaignNotExist correctly WHEN campaignCount is greater than zero', () => {
        // given
        underTest.totalCampaignCount = undefined;
        underTest.isCampaignNotExist = false;
        underTest.campaignType = 'appliedCampaignsCount';
        const campaignCount: CampaignCount = { [underTest.campaignType]: 5 };
        underTest.selectCountCampaignSummaries$ = of( campaignCount );
        spyOn( mockStore, 'select' ).withArgs( underTest.selectCountCampaignSummaries$ )
            .and.returnValue( of( campaignCount ) );

        // when
        underTest.handleCampaignsTotalCount();

        // then
        expect( underTest.totalCampaignCount ).toBe( 5 );
        expect( underTest.isCampaignNotExist ).toBeFalsy();
    } );

    it( 'Method handleCampaignsTotalCount SHOULD set totalCampaignCount and isCampaignNotExist correctly WHEN campaignCount is zero', () => {
        // given
        underTest.totalCampaignCount = undefined;
        underTest.isCampaignNotExist = false;
        underTest.campaignType = 'appliedCampaignsCount';
        const campaignCount: CampaignCount = { [underTest.campaignType]: 0 };
        underTest.totalCampaignCount = campaignCount[underTest.campaignType];
        underTest.selectCountCampaignSummaries$ = of( campaignCount );
        spyOn( mockStore, 'select' ).withArgs( underTest.selectCountCampaignSummaries$ )
            .and.returnValue( of( campaignCount ) );

        // when
        underTest.handleCampaignsTotalCount();

        // then
        expect( underTest.totalCampaignCount ).toEqual( 0 );
        expect( underTest.isCampaignNotExist ).toBeTruthy();
    } );

    it( 'Method handleCampaignsTotalCount SHOULD set totalCampaignCount and isCampaignNotExist correctly WHEN campaignCount is undefined', () => {
        // given
        const campaignCount: CampaignCount = { [underTest.campaignType]: undefined };
        underTest.selectCountCampaignSummaries$ = of( campaignCount );
        spyOn( mockStore, 'select' ).withArgs( underTest.selectCountCampaignSummaries$ )
            .and.returnValue( of( campaignCount ) );

        // when
        underTest.handleCampaignsTotalCount();

        // then
        expect( underTest.totalCampaignCount ).toBeUndefined();
        expect( underTest.isCampaignNotExist ).toBeFalsy();
    } );

    it( 'Method handleQueryParams SHOULD set query parameters correctly WHEN handleQueryParams is called', () => {
        // given
        const params: Params = {
            keyword: 'testKeyword',
            categories: '1|2',
            campaignTypes: 'type1|type2',
            campaignApplications: 'app1|app2',
            customerCountries: 'country1|country2'
        };
        underTest.queryParamSubscription$ = of( params );
        spyOn( underTest, 'loadCampaigns' ).and.stub();
        spyOn( underTest.queryParamSubscription$, 'subscribe' ).and.callFake( ( callback ) => callback( params ) );

        // when
        underTest.handleQueryParams();

        // then
        expect( underTest.keyword ).toBe( 'testKeyword' );
        expect( underTest.selectedCampaignCategories ).toBe( '1|2' );
        expect( underTest.selectedCampaignTypes ).toBe( 'type1|type2' );
        expect( underTest.selectedCampaignApplications ).toBe( 'app1|app2' );
        expect( underTest.selectedCountries ).toBe( 'country1|country2' );
        expect( underTest.conditions ).toEqual( new FindCampaignListRequest(
            underTest.siteId, 'testKeyword', '1|2', 'type1|type2', 'app1|app2', 'country1|country2', underTest.startIndex, underTest.loadMoreCampaignCount
        ) );
        expect( underTest.loadCampaigns ).toHaveBeenCalled();
    } );

    it( 'Method handleQueryParams SHOULD handle empty query parameters correctly WHEN handleQueryParams is called', () => {
        // given
        const params: Params = {};
        underTest.queryParamSubscription$ = of( params );
        spyOn( underTest, 'loadCampaigns' ).and.stub();
        spyOn( underTest.queryParamSubscription$, 'subscribe' ).and.callFake( ( callback ) => callback( params ) );

        // when
        underTest.handleQueryParams();

        // then
        expect( underTest.keyword ).toBeUndefined();
        expect( underTest.selectedCampaignCategories ).toBeUndefined();
        expect( underTest.selectedCampaignTypes ).toBeUndefined();
        expect( underTest.selectedCampaignApplications ).toBeUndefined();
        expect( underTest.selectedCountries ).toBeUndefined();
        expect( underTest.conditions ).toEqual( new FindCampaignListRequest(
            underTest.siteId, undefined, undefined, undefined, undefined, undefined, underTest.startIndex, underTest.loadMoreCampaignCount
        ) );
        expect( underTest.loadCampaigns ).toHaveBeenCalled();
    } );

    it( 'Method handleQueryParams SHOULD handle partial query parameters correctly WHEN handleQueryParams is called', () => {
        // given
        const params: Params = {
            keyword: 'testKeyword',
            categories: '1|2'
        };
        underTest.queryParamSubscription$ = of( {
            keyword: 'testKeyword',
            categories: '1|2'
        } );
        spyOn( underTest, 'loadCampaigns' ).and.stub();
        spyOn( underTest.queryParamSubscription$, 'subscribe' ).and.callFake( ( callback ) => callback( params ) );

        // when
        underTest.handleQueryParams();

        // then
        expect( underTest.keyword ).toBe( 'testKeyword' );
        expect( underTest.selectedCampaignCategories ).toBe( '1|2' );
        expect( underTest.selectedCampaignTypes ).toBeUndefined();
        expect( underTest.selectedCampaignApplications ).toBeUndefined();
        expect( underTest.selectedCountries ).toBeUndefined();
        expect( underTest.conditions ).toEqual( new FindCampaignListRequest(
            underTest.siteId, 'testKeyword', '1|2', undefined, undefined, undefined, underTest.startIndex, underTest.loadMoreCampaignCount
        ) );
        expect( underTest.loadCampaigns ).toHaveBeenCalled();
    } );

    it( 'Method handleRecommendedCampaigns SHOULD set recommended campaigns correctly WHEN handleRecommendedCampaigns is called with valid response', () => {
        // given
        const response = new RecommendedCampaigns(
            [new Campaign( 1, 'Featured Campaign' )],
            [new Campaign( 2, 'Top Campaign' )],
            [new Campaign( 3, 'Fastest Growing Campaign' )] );
        underTest.selectRecommendedCampaigns$ = of( response );
        spyOn( underTest, 'setLatestCampaigns' ).and.stub();
        spyOn( mockStore, 'select' ).and.returnValue( of( response ) );

        // when
        underTest.handleRecommendedCampaigns();

        // then
        expect( underTest.setLatestCampaigns ).toHaveBeenCalledWith( response.featuredCampaigns );
        expect( underTest.setLatestCampaigns ).toHaveBeenCalledWith( response.topCampaigns );
        expect( underTest.setLatestCampaigns ).toHaveBeenCalledWith( response.fastestGrowingCampaigns );
        expect( underTest.recommendedCampaignsCount ).toBe( 3 );
        expect( underTest.isCampaignNotExist ).toBeFalsy();
        expect( underTest.recommendedCampaigns ).toEqual( [
            new CampaignGroup( campaignGroupName.featureCampaign, response.featuredCampaigns ),
            new CampaignGroup( campaignGroupName.topCampaign, response.topCampaigns ),
            new CampaignGroup( campaignGroupName.fastestCampaign, response.fastestGrowingCampaigns )
        ] );
    } );

    it( 'Method handleRecommendedCampaigns SHOULD set isCampaignNotExist to true WHEN handleRecommendedCampaigns is called with empty response', () => {
        // given
        const response = new RecommendedCampaigns(
            [], [], []
        );
        underTest.selectRecommendedCampaigns$ = of( response );
        spyOn( underTest, 'setLatestCampaigns' ).and.stub();
        spyOn( mockStore, 'select' ).and.returnValue( of( response ) );

        // when
        underTest.handleRecommendedCampaigns();

        // then
        expect( underTest.setLatestCampaigns ).toHaveBeenCalledWith( response.featuredCampaigns );
        expect( underTest.setLatestCampaigns ).toHaveBeenCalledWith( response.topCampaigns );
        expect( underTest.setLatestCampaigns ).toHaveBeenCalledWith( response.fastestGrowingCampaigns );
        expect( underTest.recommendedCampaignsCount ).toBe( 0 );
        expect( underTest.isCampaignNotExist ).toBeTruthy();
        expect( underTest.recommendedCampaigns ).toEqual( [
            new CampaignGroup( campaignGroupName.featureCampaign, response.featuredCampaigns ),
            new CampaignGroup( campaignGroupName.topCampaign, response.topCampaigns ),
            new CampaignGroup( campaignGroupName.fastestCampaign, response.fastestGrowingCampaigns )
        ] );
    } );

    it( 'Method handleRecommendedCampaigns SHOULD handle null response correctly WHEN handleRecommendedCampaigns is called', () => {
        // given
        const response = new RecommendedCampaigns( [], [], [] )
        underTest.selectRecommendedCampaigns$ = of( response );
        spyOn( underTest, 'setLatestCampaigns' ).and.stub();
        spyOn( mockStore, 'select' ).and.returnValue( of( response ) );

        // when
        underTest.handleRecommendedCampaigns();

        // then
        expect( underTest.setLatestCampaigns ).toHaveBeenCalled();
        expect( underTest.recommendedCampaignsCount ).toBe( 0 );
        expect( underTest.isCampaignNotExist ).toBeTruthy();
        expect( underTest.recommendedCampaigns ).toEqual(
            [new CampaignGroup( campaignGroupName.featureCampaign, [] ),
                new CampaignGroup( campaignGroupName.topCampaign, [] ),
                new CampaignGroup( campaignGroupName.fastestCampaign, [] )]
        );
    } );

    it( 'Method handleResponseStatus SHOULD set isLoading correctly WHEN selectIsLoading$ emits a value', () => {
        // given
        underTest.selectIsLoading$ = of( true );
        spyOn( mockStore, 'select' ).and.returnValue( of( true ) );

        // when
        underTest.handleResponseStatus();

        // then
        expect( underTest.isLoading ).toBeTruthy();
    } );

    it( 'SHOULD set isLoadingMore correctly WHEN selectIsLoadMore$ emits a value', () => {
        // given
        underTest.selectIsLoadMore$ = of( true );
        spyOn( mockStore, 'select' ).and.returnValue( of( true ) );

        // when
        underTest.handleResponseStatus();

        // then
        expect( underTest.isLoadingMore ).toBeTruthy();
    } );

    it( 'Method handleResponseStatus SHOULD set isApplyCampaignLoading correctly WHEN selectApplyCampaignLoading$ emits a value', () => {
        // given
        underTest.selectApplyCampaignLoading$ = of( true );
        spyOn( mockStore, 'select' ).and.returnValue( of( true ) );

        // when
        underTest.handleResponseStatus();

        // then
        expect( underTest.isApplyCampaignLoading ).toBeTruthy();
    } );

    it( 'Method handleResponseStatus SHOULD set isFailed and reset related properties correctly WHEN selectIsFailed$ emits a value', () => {
        // given
        underTest.selectIsFailed$ = of( true );
        spyOn( mockStore, 'select' ).and.returnValue( of( true ) );

        // when
        underTest.handleResponseStatus();

        // then
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.isFetchingMoreCampaigns ).toBeFalsy();
        expect( underTest.isVisibleConfirmPopup ).toBeFalsy();
        expect( underTest.selectedCampaigns ).toEqual( {} );
        expect( underTest.countSelectedCampaign ).toBe( 0 );
    } );

    it( 'Method handleCampaignsSelectors SHOULD subscribe to all campaign selectors and set campaigns correctly WHEN handleCampaignsSelectors is called', () => {
        underTest.campaignSelectors = [
            { selector: selectUnaffiliatedCampaigns, type: 'unaffiliatedCampaigns' },
            { selector: selectAppliedCampaigns, type: 'appliedCampaigns' },
            { selector: selectAffiliatedCampaigns, type: 'affiliatedCampaigns' },
            { selector: selectPausedCampaigns, type: 'pausedCampaigns' },
            { selector: selectRejectedCampaigns, type: 'rejectedCampaigns' },
            { selector: selectTerminatedCampaigns, type: 'terminatedCampaigns' }
        ];
        const campaigns1: Campaign[] = [new Campaign( 1, 'Campaign 1' ), new Campaign( 2, 'Campaign 2' )];
        const campaigns2: Campaign[] = [new Campaign( 3, 'Campaign 3' ), new Campaign( 4, 'Campaign 4' )];
        const campaigns3: Campaign[] = [new Campaign( 5, 'Campaign 5' ), new Campaign( 6, 'Campaign 6' )];
        const campaigns4: Campaign[] = [new Campaign( 7, 'Campaign 7' ), new Campaign( 8, 'Campaign 8' )];
        const campaigns5: Campaign[] = [];
        const campaigns6: Campaign[] = [];
        spyOn( mockStore, 'select' ).and.returnValues(
            of( campaigns1 ),
            of( campaigns2 ),
            of( campaigns3 ),
            of( campaigns4 ),
            of( campaigns5 ),
            of( campaigns6 )
        );
        spyOn( underTest, 'setCampaigns' ).and.stub();

        // when
        underTest.handleCampaignsSelectors();

        // then
        expect( mockStore.select ).toHaveBeenCalledWith( underTest.campaignSelectors[0].selector );
        expect( mockStore.select ).toHaveBeenCalledWith( underTest.campaignSelectors[1].selector );
        expect( mockStore.select ).toHaveBeenCalledWith( underTest.campaignSelectors[2].selector );
        expect( mockStore.select ).toHaveBeenCalledWith( underTest.campaignSelectors[3].selector );
        expect( mockStore.select ).toHaveBeenCalledWith( underTest.campaignSelectors[4].selector );
        expect( mockStore.select ).toHaveBeenCalledWith( underTest.campaignSelectors[5].selector );
        expect( underTest.setCampaigns ).toHaveBeenCalledWith( campaigns1, underTest.campaignSelectors[0].type );
        expect( underTest.setCampaigns ).toHaveBeenCalledWith( campaigns2, underTest.campaignSelectors[1].type );
        expect( underTest.setCampaigns ).toHaveBeenCalledWith( campaigns3, underTest.campaignSelectors[2].type );
        expect( underTest.setCampaigns ).toHaveBeenCalledWith( campaigns4, underTest.campaignSelectors[3].type );
        expect( underTest.setCampaigns ).toHaveBeenCalledWith( campaigns5, underTest.campaignSelectors[4].type );
        expect( underTest.setCampaigns ).toHaveBeenCalledWith( campaigns6, underTest.campaignSelectors[5].type );
    } );

    it( 'Method handleAfterApplyCampaignSuccess SHOULD reset selected campaigns and count campaign summary WHEN applyingCampaignIds is not empty', () => {
        // given
        underTest.applyingCampaignIds = [1, 2, 3];
        spyOn( underTest, 'countCampaignSummary' ).and.stub();
        spyOn( underTest, 'getCurrentTab' ).and.returnValue( 'someTab' );
        spyOn( underTest, 'updateRecommendedCampaigns' ).and.stub();

        // when
        underTest.handleAfterApplyCampaignSuccess();

        // then
        expect( underTest.countCampaignSummary ).toHaveBeenCalled();
        expect( underTest.campaigns ).toEqual( [] );
        expect( underTest.applyingCampaignIds ).toEqual( [] );
    } );

    it( 'Method handleAfterApplyCampaignSuccess SHOULD update recommended campaigns WHEN current tab is recommendTab', () => {
        // given
        const campaignIds = [1, 2, 3];
        underTest.applyingCampaignIds = campaignIds;
        underTest.selectApplyCampaignSuccess$ = of( campaignIds );
        spyOn( underTest, 'countCampaignSummary' ).and.stub();
        spyOn( underTest, 'getCurrentTab' ).and.returnValue( underTest.recommendTab );
        spyOn( underTest, 'updateRecommendedCampaigns' ).and.stub();
        spyOn( mockStore, 'select' ).and.returnValue( of( campaignIds ) );

        // when
        underTest.handleAfterApplyCampaignSuccess();

        // then
        expect( underTest.updateRecommendedCampaigns ).toHaveBeenCalledWith( campaignIds );
        expect( underTest.applyingCampaignIds ).toEqual( [] );
    } );

    it( 'Method handleAfterApplyCampaignSuccess SHOULD filter out applied campaigns WHEN current tab is not recommendTab', () => {
        // given
        const campaignIds = [1, 2, 3];
        const campaigns = [new Campaign( 1, 'Campaign 1' ), new Campaign( 4, 'Campaign 4' )];
        underTest.applyingCampaignIds = campaignIds;
        underTest.campaigns = campaigns;
        underTest.selectApplyCampaignSuccess$ = of( campaignIds );
        spyOn( underTest, 'countCampaignSummary' ).and.stub();
        spyOn( underTest, 'getCurrentTab' ).and.returnValue( 'someTab' );
        spyOn( underTest, 'updateRecommendedCampaigns' ).and.stub();
        spyOn( mockStore, 'select' ).and.returnValue( of( campaigns ) );

        // when
        underTest.handleAfterApplyCampaignSuccess();

        // then
        expect( underTest.campaigns ).toEqual( [new Campaign( 4, 'Campaign 4' )] );
        expect( underTest.applyingCampaignIds ).toEqual( [] );
    } );

    it( 'Method handleAfterApplyCampaignSuccess SHOULD do nothing WHEN applyingCampaignIds is empty', () => {
        // given
        underTest.applyingCampaignIds = [];
        underTest.selectApplyCampaignSuccess$ = of( [] );
        spyOn( underTest, 'countCampaignSummary' ).and.stub();
        spyOn( underTest, 'getCurrentTab' ).and.stub();
        spyOn( underTest, 'updateRecommendedCampaigns' ).and.stub();
        spyOn( mockStore, 'select' ).and.returnValue( of( [] ) );

        // when
        underTest.handleAfterApplyCampaignSuccess();

        // then
        expect( underTest.countCampaignSummary ).not.toHaveBeenCalled();
        expect( underTest.getCurrentTab ).not.toHaveBeenCalled();
        expect( underTest.updateRecommendedCampaigns ).not.toHaveBeenCalled();
    } );

    it( 'Method updateRecommendedCampaigns SHOULD update affiliation status and applied date correctly WHEN campaignIds are provided', () => {
        // given
        const campaignIds = [1, 2];
        const campaigns = [
            new Campaign( 1, 'Campaign 1' ),
            new Campaign( 2, 'Campaign 2' ),
            new Campaign( 3, 'Campaign 3' )
        ];
        underTest.recommendedCampaigns = [
            new CampaignGroup( campaignGroupName.featureCampaign, campaigns )
        ];

        // when
        underTest.updateRecommendedCampaigns( campaignIds );

        // then
        expect( underTest.recommendedCampaigns[0].campaigns[0].affiliationStatus ).toBe( affiliationStatus.applying );
        expect( underTest.recommendedCampaigns[0].campaigns[0].appliedDate ).toBeDefined();
        expect( underTest.recommendedCampaigns[0].campaigns[1].affiliationStatus ).toBe( affiliationStatus.applying );
        expect( underTest.recommendedCampaigns[0].campaigns[1].appliedDate ).toBeDefined();
        expect( underTest.recommendedCampaigns[0].campaigns[2].affiliationStatus ).toBeUndefined();
        expect( underTest.recommendedCampaigns[0].campaigns[2].appliedDate ).toBeUndefined();
    } );

    it( 'Method updateRecommendedCampaigns SHOULD not update any campaign WHEN campaignIds is empty', () => {
        // given
        const campaignIds = [];
        const campaigns = [
            new Campaign( 1, 'Campaign 1' ),
            new Campaign( 2, 'Campaign 2' )
        ];
        underTest.recommendedCampaigns = [
            new CampaignGroup( campaignGroupName.featureCampaign, campaigns )
        ];

        // when
        underTest.updateRecommendedCampaigns( campaignIds );

        // then
        expect( underTest.recommendedCampaigns[0].campaigns[0].affiliationStatus ).toBeUndefined();
        expect( underTest.recommendedCampaigns[0].campaigns[0].appliedDate ).toBeUndefined();
        expect( underTest.recommendedCampaigns[0].campaigns[1].affiliationStatus ).toBeUndefined();
        expect( underTest.recommendedCampaigns[0].campaigns[1].appliedDate ).toBeUndefined();
    } );

    it( 'Method updateRecommendedCampaigns SHOULD handle empty campaignIds correctly', () => {
        // given
        const campaignIds = [];
        const campaigns = [
            new Campaign( 1, 'Campaign 1' ),
            new Campaign( 2, 'Campaign 2' )
        ];
        underTest.recommendedCampaigns = [
            new CampaignGroup( campaignGroupName.featureCampaign, campaigns )
        ];

        // when
        underTest.updateRecommendedCampaigns( campaignIds );

        // then
        expect( underTest.recommendedCampaigns[0].campaigns[0].affiliationStatus ).toBeUndefined();
        expect( underTest.recommendedCampaigns[0].campaigns[0].appliedDate ).toBeUndefined();
        expect( underTest.recommendedCampaigns[0].campaigns[1].affiliationStatus ).toBeUndefined();
        expect( underTest.recommendedCampaigns[0].campaigns[1].appliedDate ).toBeUndefined();
    } );

    it( 'Method countCampaignSummary SHOULD set correct values WHEN no error occur', () => {
        // given
        const campaignCount: CampaignCount = new CampaignCount(
            5
        );
        underTest.campaignType = 'featuredCampaignCount';
        spyOn( mockStore, 'dispatch' ).and.stub();
        underTest.totalCampaignCount = campaignCount[underTest.campaignType];
        const condition = new CountCampaignSummariesRequest(
            underTest.siteId,
            underTest.keyword,
            underTest.selectedCampaignCategories,
            underTest.selectedCampaignTypes,
            underTest.selectedCampaignApplications,
            underTest.selectedCountries );

        // when
        underTest.countCampaignSummary();

        // then
        expect( underTest.totalCampaignCount ).toEqual( 5 );
        expect( underTest.isCampaignNotExist ).toEqual( false );
        expect( mockStore.dispatch ).toHaveBeenCalledWith(
            countCampaignSummaries( condition )
        );
    } );

    it( 'Method setCampaigns SHOULD set campaigns correctly WHEN campaigns are provided', () => {
        // given
        underTest.conditions = new FindCampaignListRequest(
            underTest.siteId,
            'testKeyword', '1|2',
            'type1|type2', 'app1|app2',
            'country1|country2', 0, 10 );
        const campaigns: Campaign[] = [new Campaign( 1, 'Campaign 1' ), new Campaign( 2, 'Campaign 2' )];
        underTest.totalCampaignCount = 5;
        const type = 'unaffiliatedCampaigns';
        underTest.unaffiliatedCampaigns = [];
        spyOn( underTest, 'removeDuplicateData' ).and.returnValue( campaigns );

        // when
        underTest.setCampaigns( campaigns, type );

        // then
        expect( underTest.unaffiliatedCampaigns ).toEqual( campaigns );
        expect( underTest.isFetchingMoreCampaigns ).toBe( false );
        expect( underTest.conditions.startIndex ).toBe( campaigns.length );
        expect( underTest.startIndex ).toBe( campaigns.length );
        expect( underTest.campaigns ).toEqual( campaigns );
    } );

    it( 'Method setCampaigns SHOULD handle empty campaigns correctly WHEN setCampaigns is called', () => {
        // given
        underTest.conditions = new FindCampaignListRequest(
            underTest.siteId,
            'testKeyword', '1|2',
            'type1|type2', 'app1|app2',
            'country1|country2', 0, 10 );
        const campaigns: Campaign[] = [];
        const type = 'unaffiliatedCampaigns';
        underTest.unaffiliatedCampaigns = [];
        spyOn( underTest, 'removeDuplicateData' ).and.returnValue( campaigns );

        // when
        underTest.setCampaigns( campaigns, type );

        // then
        expect( underTest.unaffiliatedCampaigns ).toEqual( campaigns );
        expect( underTest.isFetchingMoreCampaigns ).toBe( false );
        expect( underTest.conditions.startIndex ).toBe( 0 );
        expect( underTest.startIndex ).toBe( 0 );
        expect( underTest.campaigns ).toEqual( campaigns );
    } );

    it( 'Method setCampaigns SHOULD handle empty campaigns correctly WHEN setCampaigns is called', () => {
        // given
        underTest.conditions = new FindCampaignListRequest(
            underTest.siteId,
            'testKeyword', '1|2',
            'type1|type2', 'app1|app2',
            'country1|country2', 0, 10 );
        const campaigns: Campaign[] = [];
        const type = 'unaffiliatedCampaigns';
        underTest.unaffiliatedCampaigns = [];
        spyOn( underTest, 'removeDuplicateData' ).and.returnValue( [] );

        // when
        underTest.setCampaigns( campaigns, type );

        // then
        expect( underTest.unaffiliatedCampaigns ).toEqual( [] );
        expect( underTest.isFetchingMoreCampaigns ).toBe( false );
        expect( underTest.conditions.startIndex ).toBe( 0 );
        expect( underTest.startIndex ).toBe( 0);
        expect( underTest.campaigns ).toEqual( [] );
    } );

    it( 'Method setCampaigns SHOULD concatenate new campaigns with existing ones WHEN setCampaigns is called', () => {
        // given
        underTest.conditions = new FindCampaignListRequest(
            underTest.siteId, 'testKeyword',
            '1|2', 'type1|type2', 'app1|app2',
            'country1|country2', 1, 10 );
        const existingCampaigns: Campaign[] = [new Campaign( 1, 'Campaign 1' )];
        const newCampaigns: Campaign[] = [new Campaign( 2, 'Campaign 2' )];
        const type = 'unaffiliatedCampaigns';
        underTest.unaffiliatedCampaigns = existingCampaigns;
        underTest.totalCampaignCount = 5;
        spyOn( underTest, 'removeDuplicateData' ).and.returnValue( [...existingCampaigns, ...newCampaigns] );

        // when
        underTest.setCampaigns( newCampaigns, type );

        // then
        expect( underTest.unaffiliatedCampaigns ).toEqual( [...existingCampaigns, ...newCampaigns] );
        expect( underTest.isFetchingMoreCampaigns ).toBe( false );
        expect( underTest.conditions.startIndex ).toBe( existingCampaigns.length + newCampaigns.length );
        expect( underTest.startIndex ).toBe( existingCampaigns.length + newCampaigns.length );
        expect( underTest.campaigns ).toEqual( [...existingCampaigns, ...newCampaigns] );
    } );

    it( 'Method displayCheckbox SHOULD return true WHEN affiliationStatusCheck is unaffiliated', () => {
        // when
        const result = underTest.displayCheckbox( affiliationStatus.unaffiliated );

        // then
        expect( result ).toBeTruthy();
    } );

    it( 'Method displayCheckbox SHOULD return true WHEN affiliationStatusCheck is rejected', () => {
        // when
        const result = underTest.displayCheckbox( affiliationStatus.rejected );

        // then
        expect( result ).toBeTruthy();
    } );

    it( 'Method displayCheckbox SHOULD return true WHEN selectedTabName is available', () => {
        // given
        underTest.selectedTabName = campaignTabName.available;

        // when
        const result = underTest.displayCheckbox( 'someStatus' );

        // then
        expect( result ).toBeTruthy();
    } );

    it( 'Method displayCheckbox SHOULD return true WHEN selectedTabName is rejected', () => {
        // given
        underTest.selectedTabName = campaignTabName.rejected;

        // when
        const result = underTest.displayCheckbox( 'someStatus' );

        // then
        expect( result ).toBeTruthy();
    } );

    it( 'Method displayCheckbox SHOULD return false WHEN affiliationStatusCheck is not unaffiliated or rejected and selectedTabName is not available or rejected', () => {
        // given
        underTest.selectedTabName = 'someOtherTab';

        // when
        const result = underTest.displayCheckbox( 'someStatus' );

        // then
        expect( result ).toBeFalsy();
    } );

    it( 'Method countSelectedCheckBox SHOULD set correct values WHEN displayCheckbox is true', () => {
        // given
        const campaign: Campaign = new Campaign( campaignId, campaignName );

        spyOn( underTest, 'displayCheckbox' ).and.returnValue( true );

        // when
        underTest.countSelectedCheckBox( campaign );

        // then
        expect( underTest.selectedCampaigns[campaignId] ).toBeTruthy();
        expect( underTest.countSelectedCampaign ).toBe( 1 );
    } );

    it( 'Method countSelectedCheckBox SHOULD set correct values WHEN displayCheckbox is false', () => {
        // given
        const campaign: Campaign = new Campaign( campaignId, campaignName );

        spyOn( underTest, 'displayCheckbox' ).and.returnValue( false );

        // when
        underTest.countSelectedCheckBox( campaign );

        // then
        expect( underTest.selectedCampaigns[campaignId] ).toBeFalsy();
        expect( underTest.countSelectedCampaign ).toBe( 0 );
    } );

    it( 'Method confirmApplications SHOULD set correct data and call setPopupConfiguration method WHEN called', () => {
        // given
        underTest.selectedCampaigns = { 123: true, 456: true, 789: true };
        spyOn( underTest, 'setPopupConfiguration' ).and.stub();

        // when
        underTest.confirmApplications();

        // then
        expect( underTest.applyingCampaignIds ).not.toBeNull();
        expect( underTest.applyingCampaignIds.length ).toBe( 3 );
        expect( underTest.applyingCampaignIds[0] ).toBe( 123 );
        expect( underTest.applyingCampaignIds[1] ).toBe( 456 );
        expect( underTest.applyingCampaignIds[2] ).toBe( 789 );
        expect( underTest.setPopupConfiguration ).toHaveBeenCalled();
    } );

    it( 'Method confirmApplication SHOULD set correct data and call setPopupConfiguration method WHEN called', () => {
        // given
        const campaignId = 222;
        spyOn( underTest, 'setPopupConfiguration' ).and.stub();

        // when
        underTest.confirmApplication( campaignId );

        // then
        expect( underTest.applyingCampaignIds ).not.toBeNull();
        expect( underTest.applyingCampaignIds.length ).toBe( 1 );
        expect( underTest.applyingCampaignIds[0] ).toBe( 222 );
        expect( underTest.setPopupConfiguration ).toHaveBeenCalled();
    } );

    it( 'Method setPopupConfiguration SHOULD set correct data and call setPopupConfiguration method WHEN called', () => {
        // given
        underTest.isVisibleConfirmPopup = false;

        // when
        underTest.setPopupConfiguration();

        // then
        expect( underTest.popupConfiguration.title ).toBe( 'Confirmation' );
        expect( underTest.popupConfiguration.actionCancellationButtonName ).toBe( 'No' );
        expect( underTest.popupConfiguration.actionConfirmationButtonName ).toBe( 'Yes' );
        expect( underTest.popupConfiguration.isActionConfirmationButtonLeft ).toBeFalsy();
        expect( underTest.popupConfiguration.message ).toBe(
            'I have read and accepted all promoting conditions of the selected campaigns' );
        expect( underTest.isVisibleConfirmPopup ).toBeTruthy();
    } );

    it( 'Method confirmPopup SHOULD call applyCampaigns method WHEN isConfirmedApplication is true', () => {
        // given
        const applyingCampginIds: number[] = [222];
        underTest.applyingCampaignIds = applyingCampginIds;
        spyOn( underTest, 'applyCampaigns' ).and.stub();

        // when
        underTest.confirmPopup( true );

        // then
        expect( underTest.applyCampaigns ).toHaveBeenCalled();
        expect( underTest.applyingCampaignIds ).toBe( applyingCampginIds );
    } );

    it( 'Method confirmPopup SHOULD not call applyCampaigns method and set correct data WHEN isConfirmedApplication is false', () => {
        // given
        const applyingCampginIds: number[] = [222];
        underTest.applyingCampaignIds = applyingCampginIds;
        spyOn( underTest, 'applyCampaigns' ).and.stub();

        // when
        underTest.confirmPopup( false );

        // then
        expect( underTest.applyCampaigns ).not.toHaveBeenCalled();
        expect( underTest.applyingCampaignIds.length ).toBe( 0 );
        expect( underTest.isVisibleConfirmPopup ).toBeFalsy();
    } );

    it( 'Method applyCampaigns SHOULD dispatch applyCampaign action WHEN called', () => {
        // given
        const siteId = 9999;
        const applyingCampaignIds: number[] = [222];
        underTest.siteId = siteId;
        underTest.applyingCampaignIds = applyingCampaignIds;
        const payload = { siteId, campaignIds: applyingCampaignIds };
        spyOn( mockStore, 'dispatch' ).and.stub();

        // when
        underTest.applyCampaigns();

        // then
        expect( mockStore.dispatch ).toHaveBeenCalledWith( applyCampaign( payload ) );
    } );

    it( 'Method getAffiliationLinks SHOULD set correct data WHEN api call is successful', () => {
        // given
        const affiliateLink = 'affiliateLink';
        const quickLink: QuickLink = new QuickLink( affiliateLink );
        spyOn( mockCreativeService, 'getQuickLink' ).and.returnValue( of( quickLink ) );
        spyOn( underTest, 'getTextLinks' ).and.stub();
        spyOn( mockStore, 'dispatch' ).and.stub();

        // when
        underTest.getAffiliationLinks( campaignId, campaignName );

        // then
        expect( underTest.campaignId ).toBe( campaignId );
        expect( underTest.campaignName ).toBe( campaignName );
        expect( underTest.quickLink ).toBe( quickLink );
        expect( underTest.getTextLinks ).toHaveBeenCalledWith( campaignId );
        expect( mockStore.dispatch ).toHaveBeenCalledWith( setLoading( { isLoading: true } ) );
    } );

    it( 'Method getAffiliationLinks SHOULD not set data WHEN api call is not successful', () => {
        // given
        spyOn( mockCreativeService, 'getQuickLink' ).and.returnValue( throwError( () =>  '' ) );
        spyOn( underTest, 'getTextLinks' ).and.stub();
        underTest.quickLink = new QuickLink();
        spyOn( mockStore, 'dispatch' ).and.stub();

        // when
        underTest.getAffiliationLinks( campaignId, campaignName );

        // then
        expect( underTest.isVisibleAffiliationLinkUrls ).toBeFalsy();
        expect( underTest.campaignId ).toBe( campaignId );
        expect( underTest.campaignName ).toBe( campaignName );
        expect( underTest.quickLink ).toEqual( new QuickLink() );
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.getTextLinks ).toHaveBeenCalledWith( campaignId );
        expect( mockStore.dispatch ).toHaveBeenCalledWith( setLoading( { isLoading: false } ) );
    } );

    it( 'Method getTextLinks SHOULD set data WHEN api call is successful', () => {
        // given
        const affiliateLink = 'affiliateLink';
        const textLink: TextLink = new TextLink();
        textLink.affiliateLink = affiliateLink;
        underTest.textLinks = [textLink];
        underTest.quickLink = new QuickLink();
        underTest.quickLink.affiliateLink = affiliateLink;
        const textLinks: TextLink[] = [textLink];
        spyOn( mockCreativeService, 'listTextLinks' ).and.returnValue( of( textLinks ) );

        // when
        underTest.getTextLinks( campaignId );

        // then
        expect( underTest.isVisibleAffiliationLinkUrls ).toBeTruthy();
        expect( underTest.textLinks ).toBe( textLinks );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
    } );

    it( 'Method getTextLinks SHOULD not set data WHEN api call is not successful', () => {
        // given
        spyOn( mockCreativeService, 'listTextLinks' ).and.returnValue( throwError( () =>  '' ) );

        // when
        underTest.getTextLinks( campaignId );

        // then
        expect( underTest.isVisibleAffiliationLinkUrls ).toBeFalsy();
        expect( underTest.textLinks ).toBeUndefined();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
    } );

    it( 'Method getTextLinks SHOULD not open Affiliate Links popup and redirect to campaign details page WHEN called', () => {
        // given
        underTest.quickLink = new QuickLink();
        const textLinks: TextLink[] = [];
        underTest.textLinks = textLinks;
        const redirectUrl = '/#/dashboard/sites/campaigns/details/' + campaignId + '/affiliated';
        spyOn( mockCreativeService, 'listTextLinks' ).and.returnValue( of( textLinks ) );
        spyOn( mockRouter, 'createUrlTree' ).and.returnValue( redirectUrl );
        spyOn( window, 'open' ).and.callThrough();

        // when
        underTest.getTextLinks( campaignId );

        // then
        expect( mockRouter.createUrlTree ).toHaveBeenCalledWith( [redirectUrl], { queryParams: { tabIndex: 1 } } );
        expect( mockCreativeService.listTextLinks ).toHaveBeenCalledWith( underTest.siteId, campaignId );
        expect( underTest.isVisibleAffiliationLinkUrls ).toBeFalsy();
        expect( window.open ).toHaveBeenCalledWith( redirectUrl, '_blank' );
    } );

    it( 'Method deleteSelector SHOULD delete selectedCampaignTypes correctly WHEN given selectedCampaignTypes data', () => {
        // given
        underTest.keyword = 'keyword';
        underTest.selectedCampaignCategories = '27|28|29';
        underTest.selectedCampaignTypes = 'CPC';
        underTest.selectedCampaignApplications = 'WEB_ONLY';
        underTest.selectedCountries = 'IDN';
        spyOn( underTest, 'navigate' ).and.stub();
        const queryParams: Params = {
            keyword: 'keyword', categories: '27|28|29',
            campaignTypes: '', campaignApplications: 'WEB_ONLY',
            customerCountries: 'IDN'
        };

        // when
        underTest.deleteSelector( new Item( '', 'CPC' ) );

        // then
        expect( underTest.navigate ).toHaveBeenCalledWith( queryParams );
    } );

    it( 'Method deleteSelector SHOULD delete selectedCampaignCategories correctly WHEN given selectedCampaignCategories data', () => {
        // given
        underTest.keyword = 'keyword';
        underTest.selectedCampaignCategories = '27|28|29';
        underTest.selectedCampaignTypes = 'CPC';
        underTest.selectedCampaignApplications = 'WEB_ONLY';
        underTest.selectedCountries = 'IDN';
        spyOn( underTest, 'navigate' ).and.stub();
        const queryParams: Params = {
            keyword: 'keyword', categories: '27|29',
            campaignTypes: 'CPC', campaignApplications: 'WEB_ONLY',
            customerCountries: 'IDN'
        };

        // when
        underTest.deleteSelector( new Item( '', '28' ) );

        // then
        expect( underTest.navigate ).toHaveBeenCalledWith( queryParams );
    } );

    it( 'Method deleteSelector SHOULD delete selectedCampaignApplication correctly WHEN given selectedCampaignApplication data', () => {
        // given
        underTest.keyword = 'keyword';
        underTest.selectedCampaignCategories = '27|28|29';
        underTest.selectedCampaignTypes = 'CPC';
        underTest.selectedCampaignApplications = 'WEB_ONLY';
        underTest.selectedCountries = 'IDN|VND';
        spyOn( underTest, 'navigate' ).and.stub();
        const queryParams: Params = {
            keyword: 'keyword', categories: '27|28|29',
            campaignTypes: 'CPC', campaignApplications: '',
            customerCountries: 'IDN|VND'
        };

        // when
        underTest.deleteSelector( new Item( '', 'WEB_ONLY' ) );

        // then
        expect( underTest.navigate ).toHaveBeenCalledWith( queryParams );
    } );

    it( 'Method deleteSelector SHOULD delete selectedCountries correctly WHEN given selectedCountries data', () => {
        // given
        underTest.keyword = 'keyword';
        underTest.selectedCampaignCategories = '27|28|29';
        underTest.selectedCampaignTypes = 'CPC';
        underTest.selectedCampaignApplications = 'WEB_ONLY';
        underTest.selectedCountries = 'IDN|VND';
        spyOn( underTest, 'navigate' ).and.stub();
        const queryParams: Params = {
            keyword: 'keyword', categories: '27|28|29',
            campaignTypes: 'CPC', campaignApplications: 'WEB_ONLY',
            customerCountries: 'IDN'
        };

        // when
        underTest.deleteSelector( new Item( '', 'VND' ) );

        // then
        expect( underTest.navigate ).toHaveBeenCalledWith( queryParams );
    } );

    it( 'Method removeDuplicateData SHOULD return correctly WHEN called', () => {
        // given
        const campaign = new Campaign( 12, 'abc' );
        const campaigns: Campaign [] = [campaign, campaign];

        // when
        const actual = underTest.removeDuplicateData( campaigns );

        // then
        expect( actual.length ).toEqual( 1 );
        expect( actual ).toEqual( [campaign] );
    } );

    it( 'Method checkForceLoadCampaign SHOULD return true WHEN window.innerWidth is greater than 1920 and campaigns are still available', () => {
        // given
        spyOnProperty( window, 'innerWidth', 'get' ).and.returnValue( 1921 );
        spyOn( underTest, 'isCampaignStillAvailable' ).and.returnValue( true );

        // when
        const result = underTest.checkForceLoadCampaign();

        // then
        expect( result ).toBeTruthy();
    } );

    it( 'Method checkForceLoadCampaign SHOULD return false WHEN window.innerWidth is less than 1920 and campaigns are still available', () => {
        // given
        spyOnProperty( window, 'innerWidth' ).and.returnValue( 1000 );
        spyOn( underTest, 'isCampaignStillAvailable' ).and.returnValue( true );

        // when
        const result = underTest.checkForceLoadCampaign();

        // then
        expect( result ).toBeFalsy();
    } );

    it( 'Method checkForceLoadCampaign SHOULD return false WHEN campaigns are not available', () => {
        // given
        spyOnProperty( window, 'innerWidth' ).and.returnValue( 1000 );
        spyOn( underTest, 'isCampaignStillAvailable' ).and.returnValue( true );

        // when
        const result = underTest.checkForceLoadCampaign();

        // then
        expect( result ).toBeFalsy();
    } );
} );
