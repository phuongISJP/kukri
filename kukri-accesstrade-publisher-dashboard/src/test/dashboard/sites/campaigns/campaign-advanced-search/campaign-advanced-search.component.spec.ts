import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Params } from '@angular/router';
import {
    CampaignAdvancedSearchComponent,
    CampaignService,
    SiteService,
    CampaignTabService,
    CountryService,
    CheckboxService,
    Campaign,
    CheckboxFilterPipe,
    CategoryService,
    Checkbox,
    Country,
    CreativeService,
    LocalStorageService,
    PublisherAccountService,
    campaignTab,
    Tab,
    DecodeStringPipe
} from '../../../../../app';

import { Observable } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';
import { Response, ResponseOptions } from "@angular/http";
import { BaseModule } from "../../../../../app/shared/modules/base.module";
import { FormsModule } from "@angular/forms";
import { PipesModule } from "../../../../../app/shared/modules/pipes.module";
import { MultiSelectorModule } from "../../../../../app/shared/modules/multi-selector.module";

class MockLocalStorageService {
}

class MockActivatedRoute {
    params: Observable<Params> = null;
};

class MockCampaignTabService { };

class MockCampaignService {
    searchCampaigns(): Observable<any> { return null };
    isAffiliated(): Observable<boolean> { return null };
};

class MockSiteService {
    getCurrentSiteId(): number { return null };
};

class MockCheckboxService {
    initCheckboxes(): Checkbox[] { return null }
};

class MockCheckboxFilterPipe {
    transform(): Checkbox[] { return null }
};

class MockTranslateService { };

class MockCountryService {
    getCurrency(): Observable<String> { return null };
    getCountries(): Observable<Country[]> { return null };
};

class MockCategoryService {
    getCategories(): Observable<any> { return null };
 };

 class MockCreativeService {
    listCreativeAvailabilities(): Observable<Campaign> { return null };
 };

class MockResponse {
    content: Campaign[];
    constructor( content: Campaign[] ) {
        this.content = content;
    }
};

class MockPublisherAccountService {
    isGlobalPublisher(): Observable<boolean> { return null };
}

class MockDecodeStringPipe {
    transform(): string { return null }
};

describe( 'CampaignAdvancedSearchComponent Test', () => {
    let underTest: CampaignAdvancedSearchComponent;
    let mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignTabService = new MockCampaignTabService();
    const mockCampaignService = new MockCampaignService();
    const mockSiteService = new MockSiteService();
    const mockCheckboxService = new MockCheckboxService();
    const mockCheckboxFilterPipe = new MockCheckboxFilterPipe
    const mockTranslateService = new MockTranslateService();
    const mockCountryService = new MockCountryService();
    const mockCategoryService = new MockCategoryService();
    const mockCreativeService = new MockCreativeService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockLocalStorageService: MockLocalStorageService = new MockLocalStorageService();
    const mockDecodeStringPipe = new MockDecodeStringPipe();

    beforeEach(() => {

        mockActivatedRoute = {
            'params': Observable.from( [{ 'id': 15, 'name': "Test campaign" }] )
        };

        TestBed.configureTestingModule( {
            imports: [
                BaseModule ,
                FormsModule,
                PipesModule,
                MultiSelectorModule
            ],
            declarations: [CampaignAdvancedSearchComponent],
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignTabService, useValue: mockCampaignTabService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: CheckboxService, useValue: mockCheckboxService },
                { provide: CheckboxFilterPipe, useValue: mockCheckboxFilterPipe },
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: CategoryService, useValue: mockCategoryService },
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: DecodeStringPipe, useValue: mockDecodeStringPipe }
            ]
        } ).compileComponents();
    } );

    beforeEach( () => {
        underTest = TestBed.createComponent( CampaignAdvancedSearchComponent ).componentInstance;
    } );

    it( 'Method search SHOULD search correct campaigns WHEN API call is successful', () => {
        //given
        const expectedStatuses: Checkbox[] = [];
        const expectedSiteID = 12;
        underTest.keyword = "keyword";
        underTest.selectedCategories = [];
        const campaignID = 15;
        const campaignName = "Test campaign";
        const campaigns: Campaign[] = [new Campaign( campaignID, campaignName )];
        const expectedResponse = new MockResponse( campaigns );
        spyOn( mockCheckboxFilterPipe, 'transform' ).and.returnValue( expectedStatuses );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteID );
        spyOn( mockCampaignService, 'searchCampaigns' ).and.returnValue( Observable.of( expectedResponse ) );
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.search();

        // then
        expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalled();
        expect( mockCampaignService.searchCampaigns ).toHaveBeenCalledWith( expectedSiteID, underTest.keyword, underTest.selectedCategories, expectedStatuses, expectedStatuses, expectedStatuses );
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( underTest.campaigns ).not.toBeNull();
        expect( underTest.campaigns ).toBe( campaigns );
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
    } );

    it( 'Method search SHOULD set true on failed WHEN error occurred and error instance is Error', () => {
        //given
        const expectedStatuses: Checkbox[] = [];
        const expectedSiteID = 13;
        underTest.keyword = "keyword";
        underTest.selectedCategories = [];
        const error = new Error();
        spyOn( mockCheckboxFilterPipe, 'transform' ).and.returnValue( expectedStatuses );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteID );
        spyOn( mockCampaignService, 'searchCampaigns' ).and.returnValue( Observable.throw( error ) );
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.search();

        // then
        expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalled();
        expect( mockCampaignService.searchCampaigns ).toHaveBeenCalledWith( expectedSiteID, underTest.keyword, underTest.selectedCategories, expectedStatuses, expectedStatuses, expectedStatuses );
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( underTest.setCurrency ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
    } );

    it( 'Method search SHOULD set true on failed WHEN error occurred and error instance is Response and error status is 404', () => {
        //given
        const expectedStatuses: Checkbox[] = [];
        const expectedSiteID = 14;
        underTest.keyword = "keyword";
        underTest.selectedCategories = [];
        const expectedResponse = new Response( new ResponseOptions() );
        expectedResponse.status = 404;
        spyOn( mockCheckboxFilterPipe, 'transform' ).and.returnValue( expectedStatuses );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteID );
        spyOn( mockCampaignService, 'searchCampaigns' ).and.returnValue( Observable.throw( expectedResponse ) );
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.search();

        // then
        expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalled();
        expect( mockCampaignService.searchCampaigns ).toHaveBeenCalledWith( expectedSiteID, underTest.keyword, underTest.selectedCategories, expectedStatuses, expectedStatuses, expectedStatuses );
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( underTest.setCurrency ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
    } );

    it( 'Method search SHOULD set true on failed WHEN error occurred and error instance is Response and error status is 500', () => {
        //given
        const expectedStatuses: Checkbox[] = [];
        const expectedSiteID = 15;
        underTest.keyword = "keyword";
        underTest.selectedCategories = [];
        const expectedResponse = new Response( new ResponseOptions() );
        expectedResponse.status = 500;
        spyOn( mockCheckboxFilterPipe, 'transform' ).and.returnValue( expectedStatuses );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteID );
        spyOn( mockCampaignService, 'searchCampaigns' ).and.returnValue( Observable.throw( expectedResponse ) );
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.search();

        // then
        expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalled();
        expect( mockCampaignService.searchCampaigns ).toHaveBeenCalledWith( expectedSiteID, underTest.keyword, underTest.selectedCategories, expectedStatuses, expectedStatuses, expectedStatuses );
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( underTest.setCurrency ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
    } );

    it( 'Method ngOnInit SHOULD call correct methods WHEN not occurred error and isCountrySelectionEnabled is true', () => {
        //given
        underTest.campaignTab = campaignTab;
        underTest.isCountrySelectionEnabled = true;
        const category = "category";
        const campaignID = 15;
        const siteId = 123;
        const name = 'name';
        const expectedStatuses: Checkbox[] = [];
        spyOn( mockCategoryService, 'getCategories' ).and.returnValue( Observable.of( category ) );
        spyOn( mockCheckboxService, 'initCheckboxes' ).and.returnValue( expectedStatuses );
        spyOn( underTest, 'checkGlobalPublisher' ).and.stub();
        spyOn( underTest, 'search' ).and.stub();
        spyOn( underTest, 'showCampaignWithDefaultTab' ).and.stub();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        spyOn( mockDecodeStringPipe, 'transform' ).and.returnValue( name );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.checkGlobalPublisher ).toHaveBeenCalled();
        expect( underTest.search ).toHaveBeenCalled();
        expect( underTest.showCampaignWithDefaultTab ).toHaveBeenCalledWith( campaignID, siteId );
        expect( underTest.keyword ).toEqual(name);
    } );

    it( 'Method ngOnInit SHOULD call correct methods WHEN not occurred error and isCountrySelectionEnabled is false and tab param does not exist', () => {
        //given
        underTest.campaignTab = campaignTab;
        underTest.isCountrySelectionEnabled = false;
        const category = "category";
        const campaignID = 15;
        const siteId = 123;
        const name = 'name';
        const expectedStatuses: Checkbox[] = [];
        spyOn( mockCategoryService, 'getCategories' ).and.returnValue( Observable.of( category ) );
        spyOn( mockCheckboxService, 'initCheckboxes' ).and.returnValue( expectedStatuses );
        spyOn( underTest, 'checkGlobalPublisher' ).and.stub();
        spyOn( underTest, 'search' ).and.stub();
        spyOn( underTest, 'showCampaignWithDefaultTab' ).and.stub();
        spyOn( underTest, 'showCampaignWithTab' ).and.stub();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        spyOn( mockDecodeStringPipe, 'transform' ).and.returnValue( name );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.checkGlobalPublisher ).not.toHaveBeenCalled();
        expect( underTest.search ).toHaveBeenCalled();
        expect( underTest.showCampaignWithDefaultTab ).toHaveBeenCalledWith( campaignID, siteId );
        expect( underTest.showCampaignWithTab ).not.toHaveBeenCalled();
        expect( underTest.keyword ).toEqual(name);
    } );

    it( 'Method ngOnInit SHOULD call correct methods WHEN not occurred error and tab param exist', () => {
        //given
        const tab = "banners";
        let route = TestBed.get(ActivatedRoute);
        route.params = Observable.from( [{
            'id': 15,
            'name': "Test campaign",
            'tab': tab
        }] );

        underTest.campaignTab = campaignTab;
        underTest.isCountrySelectionEnabled = false;
        const category = "category";
        const campaignID = 15;
        const siteId = 123;
        const name = 'name';
        const expectedStatuses: Checkbox[] = [];
        spyOn( mockCategoryService, 'getCategories' ).and.returnValue( Observable.of( category ) );
        spyOn( mockCheckboxService, 'initCheckboxes' ).and.returnValue( expectedStatuses );
        
        spyOn( underTest, 'checkGlobalPublisher' ).and.stub();
        spyOn( underTest, 'search' ).and.stub();
        spyOn( underTest, 'showCampaignWithDefaultTab' ).and.stub();
        spyOn( underTest, 'showCampaignWithTab' ).and.stub();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        spyOn( mockDecodeStringPipe, 'transform' ).and.returnValue( name );
 
        // when
        underTest.ngOnInit();

        // then
        expect( underTest.checkGlobalPublisher ).not.toHaveBeenCalled();
        expect( underTest.search ).toHaveBeenCalled();
        expect( underTest.showCampaignWithTab ).toHaveBeenCalledWith( campaignID, tab, siteId);
        expect( underTest.showCampaignWithDefaultTab ).not.toHaveBeenCalled();
        expect( underTest.keyword ).toEqual(name);
    } );

    it( 'Method checkGlobalPublisher SHOULD call setCountries WHEN isGlobalPublisher is true', () => {
        //given
        underTest.isGlobalPublisher = false;
        const expected = true;
        spyOn( mockPublisherAccountService, 'isGlobalPublisher' ).and.returnValue( Observable.of( expected ) );
        spyOn( underTest, 'setCountries' ).and.stub();

        // when
        underTest.checkGlobalPublisher();

        // then
        expect( underTest.setCountries ).toHaveBeenCalled();
        expect( underTest.isGlobalPublisher ).toBeTruthy();
    } );

    it( 'Method checkGlobalPublisher SHOULD call setCountries WHEN isGlobalPublisher is false', () => {
        //given
        underTest.isGlobalPublisher = true;
        const expected = false;
        spyOn( mockPublisherAccountService, 'isGlobalPublisher' ).and.returnValue( Observable.of( expected ) );
        spyOn( underTest, 'setCountries' ).and.stub();

        // when
        underTest.checkGlobalPublisher();

        // then
        expect( underTest.setCountries ).not.toHaveBeenCalled();
        expect( underTest.isGlobalPublisher ).toBeFalsy();
    } );

    it( 'Method setCountries SHOULD set correct data WHEN called', () => {
        //given
        underTest.countryNames = null;
        const country1: Country = new Country( "SG", "Singapore" );
        const country2: Country = new Country( "ID", "Indonesia" );
        const country3: Country = new Country( "MY", "Malaysia" );
        const expectedStatuses: Checkbox[] = [];
        const expectedCountryCodes = ["SG", "ID", "MY"];
        const expectedCountries: Country[] = [country1, country2, country3];
        spyOn( mockCountryService, 'getCountries' ).and.returnValue( Observable.of( expectedCountries ) );
        spyOn( mockCheckboxService, 'initCheckboxes' ).and.returnValue( expectedStatuses );

        // when
        underTest.setCountries();

        // then
        expect( mockCheckboxService.initCheckboxes ).toHaveBeenCalledWith( expectedCountryCodes );
        expect( underTest.countryNames["SG"] ).toBe( "Singapore" );
        expect( underTest.countryNames["ID"] ).toBe( "Indonesia" );
        expect( underTest.countryNames["MY"] ).toBe( "Malaysia" );
    } );

    it( 'Method showCampaignWithTab SHOULD call showCampaign with correct variable WHEN given tab is available', () => {
        //given
        const campaignId = 15;
        const siteId = 123;
        const campaignName = "Test campaign";
        underTest.keyword = campaignName;
        const tab = "banners";
        const campaign: Campaign = new Campaign( campaignId, campaignName );
        const availableTabs: Tab[] = [{ name: campaignTab.banners, value: true }, { name: campaignTab.productFeed, value: false }]

        spyOn( mockCreativeService, 'listCreativeAvailabilities' ).and.returnValue( Observable.of( campaign ) );
        spyOn( mockCampaignService, 'isAffiliated' ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, 'generateAvailableTabs' ).and.returnValue( availableTabs );
        spyOn( underTest, 'showCampaign' ).and.stub();

        // when
        underTest.showCampaignWithTab( campaignId, tab, siteId );

        // then
        expect( underTest.generateAvailableTabs ).toHaveBeenCalledWith( campaign );
        expect( underTest.showCampaign ).toHaveBeenCalledWith( campaignId, campaignName, tab, true );
    } );

    it( 'Method showCampaignWithTab SHOULD call showCampaign with correct variable WHEN given tab is not available', () => {
        //given
        const campaignId = 15;
        const siteId = 123;
        const campaignName = "Test campaign";
        underTest.keyword = campaignName;
        const tab = "banners";
        const campaign: Campaign = new Campaign( campaignId, campaignName );
        const availableTabs: Tab[] = [{ name: campaignTab.banners, value: false }, { name: campaignTab.productFeed, value: false }]

        spyOn( mockCreativeService, 'listCreativeAvailabilities' ).and.returnValue( Observable.of( campaign ) );
        spyOn( mockCampaignService, 'isAffiliated' ).and.returnValue( Observable.of( false ) );
        spyOn( underTest, 'generateAvailableTabs' ).and.returnValue( availableTabs );
        spyOn( underTest, 'showCampaign' ).and.stub();

        // when
        underTest.showCampaignWithTab( campaignId, tab, siteId );

        // then
        expect( underTest.generateAvailableTabs ).toHaveBeenCalledWith( campaign );
        expect( underTest.showCampaign ).toHaveBeenCalledWith( campaignId, campaignName, campaignTab.details, false );
    } );

    it( 'Method showCampaignWithDefaultTab SHOULD call showCampaign with correct variable WHEN called', () => {
        //given
        const campaignId = 15;
        const siteId = 123;
        const campaignName = "Test campaign";
        underTest.keyword = campaignName;

        spyOn( mockCampaignService, 'isAffiliated' ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, 'showCampaign' ).and.stub();

        // when
        underTest.showCampaignWithDefaultTab( campaignId, siteId );

        // then
        expect( underTest.showCampaign ).toHaveBeenCalledWith( campaignId, campaignName, campaignTab.details, true );
    } );
} );