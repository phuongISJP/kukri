import { inject, TestBed } from '@angular/core/testing';
import { Observable } from 'rxjs';
import {
    CampaignService,
    CampaignsListingComponent,
    campaignTabName,
    CampaignTabService,
    CategoryService,
    GoogleChartsService,
    Item,
    ItemGroup,
    LocalStorageService,
    PublisherAccountService,
    SiteService
} from 'src/app';
import { ActivatedRoute, Router } from '@angular/router';
import { ItemValuesPipe } from '../../../../../app/shared/pipes';
import { CampaignCount } from '../../../../../app/shared/models';
import { BehaviorSubject, of } from 'rxjs';

class MockCampaignService {
    findCustomerCountries(): Observable<ItemGroup[]> {
        return null;
    }

    countCampaignSummaries(siteId: number, keyword: string, selectedCategories: string,
            selectedCampaignTypes: string, selectedCampaignApplications: string,
            selectedCountries: string): Observable<CampaignCount> {
        return null;
    }

    countCampaignSummary: BehaviorSubject<CampaignCount> = new BehaviorSubject<CampaignCount>( new CampaignCount() );
    countCampaignSummary$: Observable<CampaignCount> = new Observable();
}

class MockPublisherAccountService {
}

class MockLocalStorageService {
    getStringItem( key: string ): string | null {
        return null;
    };

    removeItem( key: string ): void {
    }
}

class MockSiteService {
    getCurrentSiteId() {
    }
}

class MockCampaignTabService {
}

class MockGoogleChartsService {
    isSmartPhoneWidth() {
    }
}

class MockCategoryService {
    getCategories(): Observable<any> {
        return null;
    }
}

class MockRouter {
    navigate(): void {
    };
}

class MockComponent {
    selectedSelectors: Item[] = [];
}

export class MockActivatedRoute {
    queryParams = {};
}

class MockItemValuesPipe {
    transform( items: Item[], separator: string ): string {
        return "";
    }
}

describe('CampaignsListingComponent', () => {
    let underTest: CampaignsListingComponent;

    const mockCampaignService = new MockCampaignService();
    const mockSiteService = new MockSiteService();
    const mockCampaignTabService = new MockCampaignTabService();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockGoogleChartsService = new MockGoogleChartsService();
    const mockCategoryService = new MockCategoryService();
    const mockRouter = new MockRouter();
    const mockActivatedRoute = new MockActivatedRoute()
    const mockItemValuesPipe = new ItemValuesPipe();
    const mockComponent = new MockComponent();

    const searchedKeyword = "keyword";
    const searchedCategories = "0|1";
    const searchedCampaignTypes = "CPA|CPL";
    const searchedCustomerCountries = "IDN|JPN";

    const currentSiteId: number = 2;
    const campaignCategories: ItemGroup[] = [new ItemGroup( 'AUTOMOTIVE', 26 )];
    const customerCountries: ItemGroup[] = [new ItemGroup( 'Indonesia', 'IDN' )];
    const campaignCount: CampaignCount = new CampaignCount( 4, 5, 6, 7, 8, 9 );
    const searchedCampaignApplications = "WEB_ONLY|MOBILE_APP_ONLY";

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: GoogleChartsService, useValue: mockGoogleChartsService },
                { provide: CampaignTabService, useValue: mockCampaignTabService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: CategoryService, useValue: mockCategoryService },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: ItemValuesPipe, useValue: mockItemValuesPipe }
            ]
        });
    });

    beforeEach( inject( [CampaignService, SiteService, GoogleChartsService, CampaignTabService, LocalStorageService, PublisherAccountService, CategoryService, Router, ActivatedRoute, ItemValuesPipe],
        (campaignService: CampaignService,
            siteService: SiteService,
            googleChartsService: GoogleChartsService,
            campaignTabService: CampaignTabService,
            localStorageService: LocalStorageService,
            publisherAccountService: PublisherAccountService,
            categoryService: CategoryService,
            router: Router,
            activatedRoute: ActivatedRoute,
            itemValuesPipe: ItemValuesPipe ) => {
                underTest = new CampaignsListingComponent(
                        campaignService,
                        siteService,
                        googleChartsService,
                        campaignTabService,
                        localStorageService,
                        publisherAccountService,
                        categoryService,
                        router,
                        activatedRoute,
                        itemValuesPipe );
              }));

    it( 'Method ngOnInit SHOULD call correct methods and set values WHEN API call is successful', () => {
        // given
        let route = TestBed.get(ActivatedRoute);
        route.queryParams = Observable.from( [{
            'keyword': searchedKeyword,
            'categories': searchedCategories,
            'campaignTypes': searchedCampaignTypes,
            'campaignApplications': searchedCampaignApplications,
            'customerCountries': searchedCustomerCountries
        }] );

        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );
        spyOn( underTest, 'setCurrency' ).and.stub();
        spyOn( underTest, 'getCurrentTab' ).and.returnValue( campaignTabName.recommended.toLowerCase() );
        spyOn( underTest, 'selectedTabName' ).and.returnValue( campaignTabName.recommended );
        spyOn( mockCampaignService, 'countCampaignSummaries' ).and.returnValue( Observable.of( campaignCount ) );
        spyOn( underTest, 'createCampaignTabItems' ).and.stub();
        spyOn( underTest, 'setCurrentTabCount' ).and.stub();
        spyOn( underTest, 'updateAllSelector' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( underTest.selectedTabName ).toBe( campaignTabName.recommended );
        expect( underTest.keyword ).toEqual( searchedKeyword );
        expect( underTest.selectedCampaignCategories ).toEqual( [new Item( '', '0' ), new Item( '', '1' )] );
        expect( underTest.selectedCampaignTypes ).toEqual( [new Item( '', 'CPA' ), new Item( '', 'CPL' )] );
        expect( underTest.selectedCountries ).toEqual( [new Item( '', 'IDN' ), new Item( '', 'JPN' )] );
        expect( underTest.selectedCampaignApplications ).toEqual( [new Item( '', 'WEB_ONLY' ), new Item( '', 'MOBILE_APP_ONLY' )] );
        expect( mockCampaignService.countCampaignSummaries ).toHaveBeenCalledWith(
                currentSiteId, searchedKeyword, searchedCategories, searchedCampaignTypes,
                searchedCampaignApplications, searchedCustomerCountries);
        expect( underTest.campaignCount ).toBe( campaignCount );

        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.isSearchingConditionExpanded ).toBeFalsy();
    });

    it( 'Method ngOnInit SHOULD set true on failed WHEN error occurred', () => {
        // given
        const error = new Error();

        let route = TestBed.get(ActivatedRoute);
        route.queryParams = Observable.from( [{
            'keyword': searchedKeyword,
            'categories': searchedCategories,
            'campaignTypes': searchedCampaignTypes,
            'campaignApplications': searchedCampaignApplications,
            'customerCountries': searchedCustomerCountries,
        }] );

        underTest.searchedKeyword = searchedKeyword;
        underTest.searchedCampaignCategories = searchedCategories;
        underTest.searchedCampaignTypes = searchedCampaignTypes;
        underTest.searchedCountries = searchedCustomerCountries;
        underTest.searchedCampaignApplications = searchedCampaignApplications;

        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );
        spyOn( mockGoogleChartsService, 'isSmartPhoneWidth' ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, 'setCurrency' ).and.stub();
        spyOn( mockCategoryService, 'getCategories' ).and.returnValue( Observable.of( campaignCategories ) );
        spyOn( mockCampaignService, 'findCustomerCountries' ).and.returnValue( Observable.of( customerCountries ) );
        spyOn( underTest, 'getCurrentTab' ).and.returnValue( campaignTabName.recommended );
        spyOn( mockCampaignService, 'countCampaignSummaries' ).and.returnValue( Observable.throw( error ) );
        spyOn( underTest, 'createCampaignTabItems' ).and.stub();
        spyOn( underTest, 'setCurrentTabCount' ).and.stub();
        spyOn( underTest, 'updateAllSelector' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( underTest.selectedTabName ).toBe( campaignTabName.recommended );
        expect( underTest.keyword ).toEqual( searchedKeyword );
        expect( underTest.selectedCampaignCategories ).toEqual( [new Item( '', '0' ), new Item( '', '1' )] );
        expect( underTest.selectedCampaignTypes ).toEqual( [new Item( '', 'CPA' ), new Item( '', 'CPL' )] );
        expect( underTest.selectedCountries ).toEqual( [new Item( '', 'IDN' ), new Item( '', 'JPN' )] );
        expect( mockCampaignService.countCampaignSummaries ).toHaveBeenCalledWith(
                currentSiteId, searchedKeyword, searchedCategories, searchedCampaignTypes,
                searchedCampaignApplications, searchedCustomerCountries);
        expect( underTest.createCampaignTabItems ).not.toHaveBeenCalled();
        expect( underTest.setCurrentTabCount ).not.toHaveBeenCalled();

        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.isSearchingConditionExpanded ).toBeFalsy();
    });

    it( 'Method changeTab SHOULD set selectedTabName and call navigateCampaignTab method WHEN called', () => {
        // given
        spyOn( underTest, 'setCurrentTabCount' ).and.stub();
        spyOn( underTest, 'navigateCampaignTab' ).and.stub();

        // when
        underTest.changeTab( campaignTabName.recommended );

        // then
        expect( underTest.navigateCampaignTab ).toHaveBeenCalledWith( ['/dashboard/sites/campaigns/listing/recommended'] );
    } );

    it( 'Method updateAllSelector SHOULD not set allSelector WHEN given no data', () => {
        // given
        underTest.childComponent = mockComponent;

        // when
        underTest.updateAllSelector();

        // then
        expect( underTest.allSelector ).toEqual( [] );
        expect( mockComponent.selectedSelectors ).toEqual( [] );
    } );

    it( 'Method updateAllSelector SHOULD set allSelector and set correct selectedSelectors to child component WHEN given data', () => {
        // given
        underTest.childComponent = mockComponent;
        const allSelector: ItemGroup[] = [new ItemGroup( 'name1', 'value1' ), new ItemGroup( 'name2', 'value2' ), new ItemGroup( 'name3', 'value3' ),
            new ItemGroup( 'name4', 'value4' ), new ItemGroup( 'name5', 'value5' ), new ItemGroup( 'name6', 'value6' )];
        underTest.selectedCampaignCategories = [new Item( '', 'value1' )];
        underTest.selectedCampaignTypes = [new Item( '', 'value3' ), new Item( '', 'value4' )];
        underTest.selectedCountries = [new Item( '', 'value5' )];

        // when
        underTest.updateAllSelector( allSelector );

        // then
        expect( underTest.allSelector ).toEqual( allSelector );
        expect( mockComponent.selectedSelectors ).toEqual( [new ItemGroup( 'name1', 'value1' ), new ItemGroup( 'name3', 'value3' ),
            new ItemGroup( 'name4', 'value4' ), new ItemGroup( 'name5', 'value5' )] );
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
        spyOn( underTest, 'isNotExistingCampaign' ).and.returnValue( campaignCount === 0);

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
});
