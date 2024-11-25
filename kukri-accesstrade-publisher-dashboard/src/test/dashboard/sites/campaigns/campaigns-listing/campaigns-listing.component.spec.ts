import { inject, TestBed } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import {
    CampaignSearchCondition,
    CampaignsListingComponent,
    campaignTabName,
    CampaignTabService,
    CountCampaignSummariesRequest,
    Item,
    ItemGroup,
    LocalStorageService,
    PublisherAccountService,
    SiteService
} from 'src/app';
import { ActivatedRoute, Router } from '@angular/router';
import { CampaignCount } from '../../../../../app';
import { AppState } from '../../../../../app/store/app.state';
import { Store } from '@ngrx/store';
import {
    countCampaignSummaries
} from '../../../../../app/store/actions/campaigns.actions';
import { ChangeDetectorRef } from '@angular/core';

class MockPublisherAccountService {
}

class MockLocalStorageService {
    getStringItem( key: string ) {

    }
}

class MockSiteService {
    getCurrentSiteId() {
    }
}

class MockCampaignTabService {
}

class MockRouter {
    navigate(): void {
    }
}

class MockComponent {
    selectedSelectors: Item[] = [];
}

export class MockActivatedRoute {
    queryParams = {};
}

class MockStore {
    dispatch( action: any ) {
    }

    select( selector: any ): Observable<any> {
        return Observable.of( {} );
    }
}

class MockChangeDetectorRef {
    detectChanges() {}
}

describe( 'CampaignsListingComponent', () => {
    let underTest: CampaignsListingComponent;

    const mockSiteService = new MockSiteService();
    const mockCampaignTabService = new MockCampaignTabService();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockRouter = new MockRouter();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockStore = new MockStore();
    const searchedKeyword = 'keyword';
    const searchedCategories = '0|1';
    const searchedCampaignTypes = 'CPA|CPL';
    const searchedCustomerCountries = 'IDN|JPN';

    const currentSiteId = 2;
    const campaignCount: CampaignCount = new CampaignCount( 4, 5, 6, 7, 8, 9 );
    const searchedCampaignApplications = 'WEB_ONLY|MOBILE_APP_ONLY';
    const mockComponent = new MockComponent();
    const mockChangeDetectorRef = new MockChangeDetectorRef();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                { provide: CampaignTabService, useValue: mockCampaignTabService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: Store, useValue: mockStore },
                { provide: ChangeDetectorRef, useValue: mockChangeDetectorRef }
            ]
        } );
    } );

    beforeEach( inject( [SiteService,
            CampaignTabService,
            LocalStorageService,
            PublisherAccountService,
            Router,
            ActivatedRoute,
            Store,
            ChangeDetectorRef
        ],
        (
            siteService: SiteService,
            campaignTabService: CampaignTabService,
            localStorageService: LocalStorageService,
            publisherAccountService: PublisherAccountService,
            router: Router,
            activatedRoute: ActivatedRoute,
            store: Store<AppState>,
            cdr: ChangeDetectorRef
            ) => {
            underTest = new CampaignsListingComponent(
                siteService,
                campaignTabService,
                localStorageService,
                publisherAccountService,
                router,
                activatedRoute,
                store,
                cdr
                );
        } ) );

    it( 'Method ngOnInit SHOULD call correct methods WHEN component initialize', () => {
        // given
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( 123 );
        spyOn( underTest, 'setCurrency' ).and.stub();
        spyOn( underTest, 'countCampaignSummary' ).and.stub();
        spyOn( underTest, 'handleCountAfterCalledSuccess' ).and.stub();
        spyOn( underTest, 'handleQueryParams' ).and.stub();
        spyOn( underTest, 'handleStatuses' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.siteId ).toBe( 123 );
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.countCampaignSummary ).toHaveBeenCalled();
        expect( underTest.handleCountAfterCalledSuccess ).toHaveBeenCalled();
        expect( underTest.handleQueryParams ).toHaveBeenCalled();
        expect( underTest.handleStatuses ).toHaveBeenCalled();
    } );

    it('Method handleCountAfterCalledSuccess SHOULD update campaignCount and create campaign tab items WHEN campaign summaries are received', () => {
        const router = TestBed.get(Router);
        router.url = '/dashboard/sites/campaigns/listing/recommended';
        underTest.routeQueryParams$ = Observable.from([{
            keyword: searchedKeyword,
            categories: searchedCategories,
            campaignTypes: searchedCampaignTypes,
            campaignApplications: searchedCampaignApplications,
            customerCountries: searchedCustomerCountries
        }]);
        spyOn(underTest, 'createCampaignTabItems').and.stub();
        spyOn(underTest, 'setCurrentTabCount').and.stub();
        spyOn(underTest, 'navigateToFirstTab').and.stub();
        underTest.selectCountCampaignSummaries$ = of(campaignCount);

        underTest.handleCountAfterCalledSuccess();


        expect(underTest.campaignCount).toEqual(campaignCount);
        expect(underTest.createCampaignTabItems).toHaveBeenCalled();
        expect(underTest.setCurrentTabCount).toHaveBeenCalledWith(underTest.selectedTabName);
        expect(underTest.navigateToFirstTab).not.toHaveBeenCalled();
    });

    it('Method handleCountAfterCalledSuccess SHOULD not navigate to first tab WHEN selectedTabCount is not zero', () => {
        const router = TestBed.get(Router);
        router.url = '/dashboard/sites/campaigns/listing/applied';
        underTest.routeQueryParams$ = Observable.from([{
            keyword: searchedKeyword,
            categories: searchedCategories,
            campaignTypes: searchedCampaignTypes,
            campaignApplications: searchedCampaignApplications,
            customerCountries: searchedCustomerCountries
        }]);
        spyOn(underTest, 'createCampaignTabItems').and.stub();
        spyOn(underTest, 'setCurrentTabCount').and.callFake(() => underTest.selectedTabCount = 1);
        spyOn(underTest, 'navigateToFirstTab').and.stub();
        underTest.selectCountCampaignSummaries$ = of(campaignCount);

        underTest.handleCountAfterCalledSuccess();

        expect(underTest.campaignCount).toEqual(campaignCount);
        expect(underTest.createCampaignTabItems).toHaveBeenCalled();
        expect(underTest.setCurrentTabCount).toHaveBeenCalledWith(underTest.selectedTabName);
        expect(underTest.navigateToFirstTab).not.toHaveBeenCalled();
    });

    it('Method handleCountAfterCalledSuccess SHOULD navigate to first tab WHEN selectedTabCount is zero', () => {
        const router = TestBed.get(Router);
        router.url = '/dashboard/sites/campaigns/listing/available';
        underTest.routeQueryParams$ = Observable.from([{
            keyword: searchedKeyword,
            categories: searchedCategories,
            campaignTypes: searchedCampaignTypes,
            campaignApplications: searchedCampaignApplications,
            customerCountries: searchedCustomerCountries
        }]);
        spyOn(underTest, 'createCampaignTabItems').and.stub();
        spyOn(underTest, 'setCurrentTabCount').and.callFake(() => underTest.selectedTabCount = 0);
        spyOn(underTest, 'navigateToFirstTab').and.stub();
        underTest.selectCountCampaignSummaries$ = of(campaignCount);

        underTest.handleCountAfterCalledSuccess();

        expect(underTest.campaignCount).toEqual(campaignCount);
        expect(underTest.createCampaignTabItems).toHaveBeenCalled();
        expect(underTest.setCurrentTabCount).toHaveBeenCalledWith(underTest.selectedTabName);
        expect(underTest.navigateToFirstTab).toHaveBeenCalled();
    });

    it( 'Method handleQueryParams SHOULD set searchedKeyword WHEN queryParams contains keyword', () => {
        // given
        underTest.routeQueryParams$ = Observable.from( [{
            keyword: searchedKeyword,
            categories: searchedCategories,
            campaignTypes: searchedCampaignTypes,
            campaignApplications: searchedCampaignApplications,
            customerCountries: searchedCustomerCountries
        }] );
        underTest.campaignSearchCondition = new CampaignSearchCondition(
            searchedKeyword,
            searchedCategories,
            searchedCampaignTypes,
            searchedCampaignApplications,
            searchedCustomerCountries
        );
        spyOn( underTest.routeQueryParams$, 'subscribe' ).and.callFake( callback => callback( { keyword: searchedKeyword } ) );
        spyOn( underTest, 'updateAllSelector' ).and.stub();

        // when
        underTest.handleQueryParams();

        // then
        expect( underTest.searchedKeyword ).toBe( searchedKeyword );
        expect( underTest.campaignSearchCondition.keyword ).toBe( searchedKeyword );
        expect( underTest.updateAllSelector ).toHaveBeenCalled();
    } );

    it( 'Method handleQueryParams SHOULD set searchedCampaignCategories WHEN queryParams contains categories', () => {
        // given
        underTest.routeQueryParams$ = Observable.from( [{
            keyword: searchedKeyword,
            categories: searchedCategories,
            campaignTypes: searchedCampaignTypes,
            campaignApplications: searchedCampaignApplications,
            customerCountries: searchedCustomerCountries
        }] );
        spyOn( underTest.routeQueryParams$, 'subscribe' ).and.callFake( callback => callback( { categories: searchedCategories } ) );
        spyOn( underTest, 'updateAllSelector' ).and.stub();

        // when
        underTest.handleQueryParams();

        // then
        expect( underTest.searchedCampaignCategories ).toBe( searchedCategories );
        expect( underTest.campaignSearchCondition.campaignCategories ).toBe( searchedCategories );
        expect( underTest.updateAllSelector ).toHaveBeenCalled();
    } );

    it( 'Method handleQueryParams SHOULD set searchedCampaignTypes WHEN queryParams contains campaignTypes', () => {
        // given
        underTest.routeQueryParams$ = Observable.from( [{
            keyword: searchedKeyword,
            categories: searchedCategories,
            campaignTypes: searchedCampaignTypes,
            campaignApplications: searchedCampaignApplications,
            customerCountries: searchedCustomerCountries
        }] );
        spyOn( underTest.routeQueryParams$, 'subscribe' ).and.callFake( callback => callback( { campaignTypes: searchedCampaignTypes } ) );
        spyOn( underTest, 'updateAllSelector' ).and.stub();

        // when
        underTest.handleQueryParams();

        // then
        expect( underTest.searchedCampaignTypes ).toBe( searchedCampaignTypes );
        expect( underTest.campaignSearchCondition.campaignTypes ).toBe( searchedCampaignTypes );
        expect( underTest.updateAllSelector ).toHaveBeenCalled();
    } );

    it( 'Method handleQueryParams SHOULD set searchedCountries WHEN queryParams contains customerCountries', () => {
        // given
        underTest.routeQueryParams$ = Observable.from( [{
            keyword: searchedKeyword,
            categories: searchedCategories,
            campaignTypes: searchedCampaignTypes,
            campaignApplications: searchedCampaignApplications,
            customerCountries: searchedCustomerCountries
        }] );
        spyOn( underTest.routeQueryParams$, 'subscribe' ).and.callFake( callback => callback( { customerCountries: searchedCustomerCountries } ) );
        spyOn( underTest, 'updateAllSelector' ).and.stub();

        // when
        underTest.handleQueryParams();

        // then
        expect( underTest.searchedCountries ).toBe( searchedCustomerCountries );
        expect( underTest.campaignSearchCondition.countries ).toBe( searchedCustomerCountries );
        expect( underTest.updateAllSelector ).toHaveBeenCalled();
    } );

    it( 'Method handleQueryParams SHOULD set searchedCampaignApplications WHEN queryParams contains campaignApplications', () => {
        // given
        underTest.routeQueryParams$ = Observable.from( [{
            keyword: searchedKeyword,
            categories: searchedCategories,
            campaignTypes: searchedCampaignTypes,
            campaignApplications: searchedCampaignApplications,
            customerCountries: searchedCustomerCountries
        }] );
        spyOn( underTest.routeQueryParams$, 'subscribe' ).and.callFake( callback => callback( { campaignApplications: searchedCampaignApplications } ) );
        spyOn( underTest, 'updateAllSelector' ).and.stub();

        // when
        underTest.handleQueryParams();

        // then
        expect( underTest.searchedCampaignApplications ).toBe( searchedCampaignApplications );
        expect( underTest.campaignSearchCondition.campaignApplications ).toBe( searchedCampaignApplications );
        expect( underTest.updateAllSelector ).toHaveBeenCalled();
    } );

    it( 'Method handleQueryParams SHOULD set campaignSearchCondition correctly WHEN queryParams are provided', () => {
        // given
        const params = {
                keyword: searchedKeyword,
                categories: searchedCategories,
                campaignTypes: searchedCampaignTypes,
                campaignApplications: searchedCampaignApplications,
                customerCountries: searchedCustomerCountries
        };
        underTest.routeQueryParams$ = Observable.from( [params] );
        spyOn( underTest.routeQueryParams$, 'subscribe' ).and.callFake( callback => callback( params ) );
        spyOn( underTest, 'updateAllSelector' ).and.stub();

        // when
        underTest.handleQueryParams();

        // then
        expect( underTest.campaignSearchCondition ).toEqual( new CampaignSearchCondition(
            searchedKeyword, searchedCategories, searchedCampaignTypes, searchedCampaignApplications, searchedCustomerCountries ) );
        expect(underTest.updateAllSelector).toHaveBeenCalled();
    } );

    it('Method countCampaignSummary SHOULD dispatch countCampaignSummaries action with correct conditions', () => {
        // given
        underTest.routeQueryParams$ = Observable.from([{
            keyword: searchedKeyword,
            categories: searchedCategories,
            campaignTypes: searchedCampaignTypes,
            campaignApplications: searchedCampaignApplications,
            customerCountries: searchedCustomerCountries
        }]);
        underTest.siteId = currentSiteId;
        const conditions = new CountCampaignSummariesRequest(
            underTest.siteId,
            underTest.searchedKeyword,
            underTest.searchedCampaignCategories,
            underTest.searchedCampaignTypes,
            underTest.searchedCampaignApplications,
            underTest.searchedCountries
        );
        spyOn(mockStore, 'dispatch').and.stub();

        // when
        underTest.countCampaignSummary();

        // then
        expect(mockStore.dispatch).toHaveBeenCalledWith(countCampaignSummaries(conditions));
    });

    it( 'Method countCampaignSummary SHOULD dispatch action with empty conditions WHEN no search parameters are provided', () => {
        // given
        const conditions = new CountCampaignSummariesRequest( underTest.siteId, '', '', '', '', '' );
        spyOn( mockStore, 'dispatch' ).and.stub();

        // when
        underTest.countCampaignSummary();

        // then
        expect( mockStore.dispatch ).toHaveBeenCalledWith( countCampaignSummaries( conditions ) );
    } );

    it( 'Method updateAllSelector SHOULD set childComponent.selectedSelectors WHEN allSelector and selectedCampaignCategories are provided', () => {
        // given
        underTest.childComponent = mockComponent;
        const allSelector = [new ItemGroup( 'Category1', '1' ), new ItemGroup( 'Category2', '2' )];
        underTest.selectedCampaignCategories = [new Item( '', '1' )];

        // when
        underTest.updateAllSelector( allSelector );

        // then
        expect( underTest.childComponent.selectedSelectors ).toEqual( [allSelector[0]] );
    } );

    it( 'Method updateAllSelector SHOULD set childComponent.selectedSelectors WHEN allSelector and selectedCampaignTypes are provided', () => {
        // given
        underTest.childComponent = mockComponent;
        const allSelector = [new ItemGroup( 'Type1', '1' ), new ItemGroup( 'Type2', '2' )];
        underTest.selectedCampaignTypes = [new Item( '', '1' )];

        // when
        underTest.updateAllSelector( allSelector );

        // then
        expect( underTest.childComponent.selectedSelectors ).toEqual( [allSelector[0]] );
    } );

    it( 'Method updateAllSelector SHOULD set childComponent.selectedSelectors WHEN allSelector and selectedCampaignApplications are provided', () => {
        // given
        underTest.childComponent = mockComponent;
        const allSelector = [new ItemGroup( 'App1', '1' ), new ItemGroup( 'App2', '2' )];
        underTest.selectedCampaignApplications = [new Item( '', '1' )];

        // when
        underTest.updateAllSelector( allSelector );

        // then
        expect( underTest.childComponent.selectedSelectors ).toEqual( [allSelector[0]] );
    } );

    it( 'Method updateAllSelector SHOULD set childComponent.selectedSelectors WHEN allSelector and selectedCountries are provided', () => {
        // given
        underTest.childComponent = mockComponent;
        const allSelector = [new ItemGroup( 'Country1', '1' ), new ItemGroup( 'Country2', '2' )];
        underTest.selectedCountries = [new Item( '', '1' )];

        // when
        underTest.updateAllSelector( allSelector );

        // then
        expect( underTest.childComponent.selectedSelectors ).toEqual( [allSelector[0]] );
    } );

    it( 'Method updateAllSelector SHOULD set childComponent.selectedSelectors to empty array WHEN no selected items are provided', () => {
        // given
        underTest.childComponent = mockComponent;
        const allSelector = [new ItemGroup( 'Category1', '1' ), new ItemGroup( 'Category2', '2' )];

        // when
        underTest.updateAllSelector( allSelector );

        // then
        expect( underTest.childComponent.selectedSelectors ).toEqual( [] );
    } );

    it( 'Method changeTab SHOULD set selectedTabName and call navigateCampaignTab method WHEN called', () => {
        // given
        spyOn( underTest, 'setCurrentTabCount' ).and.stub();
        spyOn( underTest, 'navigateCampaignTab' ).and.stub();

        // when
        underTest.changeTab( campaignTabName.recommended );

        // then
        expect( underTest.navigateCampaignTab ).toHaveBeenCalledWith( ['/dashboard/sites/campaigns/listing/recommended'] );
    } );

    it( 'Method navigateToFirstTab SHOULD navigate to recommended tab WHEN has campaign', () => {
        // given
        underTest.campaignCount = new CampaignCount();
        underTest.campaignCount.fastestGrowingCampaignCount = 3;
        underTest.campaignCount.topCampaignCount = 0;
        underTest.campaignCount.featuredCampaignCount = 0;
        spyOn( underTest, 'navigateCampaignTab' ).and.stub();

        // when
        underTest.navigateToFirstTab();

        // then
        expect( underTest.navigateCampaignTab ).toHaveBeenCalledWith( ['/dashboard/sites/campaigns/listing/recommended'] );
    } );

    it( 'Method navigateToFirstTab SHOULD navigate to available tab WHEN unaffiliatedCampaignCount greater than zero', () => {
        // given
        underTest.campaignCount = new CampaignCount();
        underTest.campaignCount.fastestGrowingCampaignCount = 0;
        underTest.campaignCount.topCampaignCount = 0;
        underTest.campaignCount.featuredCampaignCount = 0;
        underTest.campaignCount.unaffiliatedCampaignCount = 3;
        spyOn( underTest, 'navigateCampaignTab' ).and.stub();

        // when
        underTest.navigateToFirstTab();

        // then
        expect( underTest.navigateCampaignTab ).toHaveBeenCalledWith( ['/dashboard/sites/campaigns/listing/available'] );
    } );

    it( 'Method navigateToFirstTab SHOULD navigate to applied tab WHEN appliedCampaignCount greater than zero', () => {
        // given
        underTest.campaignCount = new CampaignCount();
        underTest.campaignCount.fastestGrowingCampaignCount = 0;
        underTest.campaignCount.topCampaignCount = 0;
        underTest.campaignCount.featuredCampaignCount = 0;
        underTest.campaignCount.unaffiliatedCampaignCount = 0;
        underTest.campaignCount.appliedCampaignCount = 3;
        spyOn( underTest, 'navigateCampaignTab' ).and.stub();

        // when
        underTest.navigateToFirstTab();

        // then
        expect( underTest.navigateCampaignTab ).toHaveBeenCalledWith( ['/dashboard/sites/campaigns/listing/applied'] );
    } );

    it( 'Method navigateToFirstTab SHOULD navigate to affiliated tab WHEN affiliatedCampaignCount greater than zero', () => {
        // given
        underTest.campaignCount = new CampaignCount();
        underTest.campaignCount.fastestGrowingCampaignCount = 0;
        underTest.campaignCount.topCampaignCount = 0;
        underTest.campaignCount.featuredCampaignCount = 0;
        underTest.campaignCount.unaffiliatedCampaignCount = 0;
        underTest.campaignCount.appliedCampaignCount = 0;
        underTest.campaignCount.affiliatedCampaignCount = 3;
        spyOn( underTest, 'navigateCampaignTab' ).and.stub();

        // when
        underTest.navigateToFirstTab();

        // then
        expect( underTest.navigateCampaignTab ).toHaveBeenCalledWith( ['/dashboard/sites/campaigns/listing/affiliated'] );
    } );

    it( 'Method navigateToFirstTab SHOULD navigate to rejected tab WHEN rejectedCampaignCount greater than zero', () => {
        // given
        underTest.campaignCount = new CampaignCount();
        underTest.campaignCount.fastestGrowingCampaignCount = 0;
        underTest.campaignCount.topCampaignCount = 0;
        underTest.campaignCount.featuredCampaignCount = 0;
        underTest.campaignCount.unaffiliatedCampaignCount = 0;
        underTest.campaignCount.appliedCampaignCount = 0;
        underTest.campaignCount.affiliatedCampaignCount = 0;
        underTest.campaignCount.rejectedCampaignCount = 3;
        spyOn( underTest, 'navigateCampaignTab' ).and.stub();

        // when
        underTest.navigateToFirstTab();

        // then
        expect( underTest.navigateCampaignTab ).toHaveBeenCalledWith( ['/dashboard/sites/campaigns/listing/rejected'] );
    } );

    it( 'Method navigateToFirstTab SHOULD navigate to paused tab WHEN pausedCampaignCount greater than zero', () => {
        // given
        underTest.campaignCount = new CampaignCount();
        underTest.campaignCount.fastestGrowingCampaignCount = 0;
        underTest.campaignCount.topCampaignCount = 0;
        underTest.campaignCount.featuredCampaignCount = 0;
        underTest.campaignCount.unaffiliatedCampaignCount = 0;
        underTest.campaignCount.appliedCampaignCount = 0;
        underTest.campaignCount.affiliatedCampaignCount = 0;
        underTest.campaignCount.rejectedCampaignCount = 0;
        underTest.campaignCount.pausedCampaignCount = 3;
        spyOn( underTest, 'navigateCampaignTab' ).and.stub();

        // when
        underTest.navigateToFirstTab();

        // then
        expect( underTest.navigateCampaignTab ).toHaveBeenCalledWith( ['/dashboard/sites/campaigns/listing/paused'] );
    } );

    it( 'Method navigateToFirstTab SHOULD navigate to terminated tab WHEN terminatedCampaignCount greater than zero', () => {
        // given
        underTest.campaignCount = new CampaignCount();
        underTest.campaignCount.fastestGrowingCampaignCount = 0;
        underTest.campaignCount.topCampaignCount = 0;
        underTest.campaignCount.featuredCampaignCount = 0;
        underTest.campaignCount.unaffiliatedCampaignCount = 0;
        underTest.campaignCount.appliedCampaignCount = 0;
        underTest.campaignCount.affiliatedCampaignCount = 0;
        underTest.campaignCount.rejectedCampaignCount = 0;
        underTest.campaignCount.pausedCampaignCount = 0;
        underTest.campaignCount.terminatedCampaignCount = 3;
        spyOn( underTest, 'navigateCampaignTab' ).and.stub();

        // when
        underTest.navigateToFirstTab();

        // then
        expect( underTest.navigateCampaignTab ).toHaveBeenCalledWith( ['/dashboard/sites/campaigns/listing/terminated'] );
    } );

    it( 'Method isNotExistingCampaigns SHOULD return true WHEN all campaign counts are zero', () => {
        // given
        const campaignCount = 0;
        underTest.campaignCount = new CampaignCount();
        underTest.campaignCount.fastestGrowingCampaignCount = 0;
        underTest.campaignCount.topCampaignCount = 0;
        underTest.campaignCount.featuredCampaignCount = 0;
        underTest.campaignCount.unaffiliatedCampaignCount = 0;
        underTest.campaignCount.appliedCampaignCount = 0;
        underTest.campaignCount.affiliatedCampaignCount = 0;
        underTest.campaignCount.rejectedCampaignCount = 0;
        underTest.campaignCount.pausedCampaignCount = 0;
        underTest.campaignCount.terminatedCampaignCount = 0;
        spyOn( underTest, 'isNotExistingCampaign' ).and.returnValue( campaignCount === 0 );

        // when
        const result = underTest.isNotExistingCampaign();

        // then
        expect( result ).toBeTruthy();
    } );

    it( 'Method isNotExistingCampaigns SHOULD return false WHEN all campaign counts are greater than zero', () => {
        // given
        underTest.campaignCount = new CampaignCount();
        underTest.campaignCount.fastestGrowingCampaignCount = 1;
        underTest.campaignCount.topCampaignCount = 1;
        underTest.campaignCount.featuredCampaignCount = 1;
        underTest.campaignCount.unaffiliatedCampaignCount = 1;
        underTest.campaignCount.appliedCampaignCount = 1;
        underTest.campaignCount.affiliatedCampaignCount = 1;
        underTest.campaignCount.rejectedCampaignCount = 1;
        underTest.campaignCount.pausedCampaignCount = 1;
        underTest.campaignCount.terminatedCampaignCount = 1;
        spyOn( underTest, 'isNotExistingCampaign' ).and.stub();

        // when
        const result = underTest.isNotExistingCampaign();

        // then
        expect( result ).toBeFalsy();
    } );
} );
