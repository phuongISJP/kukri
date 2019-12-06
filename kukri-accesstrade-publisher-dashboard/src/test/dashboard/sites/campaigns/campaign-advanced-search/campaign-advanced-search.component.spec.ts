import { TestBed, inject } from '@angular/core/testing';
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
    LocalStorageService
} from '../../../../../app';

import { Observable } from 'rxjs/Observable';
import { TranslateService } from 'ng2-translate';
import { Response, ResponseOptions } from "@angular/http";

class MockLocalStorageService {
}

class MockActivatedRoute {
    params: Observable<Params> = null;
};

class MockCampaignTabService { };

class MockCampaignService {
    searchCampaigns(): Observable<any> { return null };
};

class MockSiteService {
    getCurrentSiteId(): number { return null };
};

class MockCheckboxService { };

class MockCheckboxFilterPipe {
    transform(): Checkbox[] { return null }
};

class MockTranslateService { };

class MockCountryService {
    getCurrency(): Observable<String> { return null };
};

class MockCategoryService { };

class MockResponse {
    content: Campaign[];
    constructor( content: Campaign[] ) {
        this.content = content;
    }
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
    const mockLocalStorageService: MockLocalStorageService = new MockLocalStorageService();

    beforeEach(() => {

        mockActivatedRoute = {
            'params': Observable.from( [{ 'id': 15, 'name': "Test campaign" }] )
        };

        TestBed.configureTestingModule( {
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
                { provide: LocalStorageService, useValue: mockLocalStorageService }
            ]
        } );
    } );

    beforeEach( inject( [ActivatedRoute, CampaignTabService, CampaignService, SiteService, CheckboxService, CheckboxFilterPipe, TranslateService, CountryService, CategoryService],
        ( activatedRoute: ActivatedRoute,
            campaignTabService: CampaignTabService,
            campaignService: CampaignService,
            siteService: SiteService,
            checkboxService: CheckboxService,
            checkboxFilterPipe: CheckboxFilterPipe,
            translateService: TranslateService,
            countryService: CountryService,
            categoryService: CategoryService,
            localStorageService: LocalStorageService) => {
            underTest = new CampaignAdvancedSearchComponent( activatedRoute, campaignTabService, campaignService, siteService, checkboxService, checkboxFilterPipe, translateService, countryService, categoryService , localStorageService);
        } ) );

    it( 'Method search SHOULD search correct campaigns WHEN API call is successful', () => {
        //given
        const expectedCampaignTypesAndAffiliationStatuses: Checkbox[] = [];
        const expectedSiteID = 12;
        underTest.keyword = "keyword";
        underTest.selectedCategories = [];
        const campaignID = 15;
        const campaignName = "Test campaign";
        const campaigns: Campaign[] = [new Campaign( campaignID, campaignName )];
        const expectedResponse = new MockResponse( campaigns );
        spyOn( mockCheckboxFilterPipe, 'transform' ).and.returnValue( expectedCampaignTypesAndAffiliationStatuses );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteID );
        spyOn( mockCampaignService, 'searchCampaigns' ).and.returnValue( Observable.of( expectedResponse ) );
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.search();

        // then
        expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalled();
        expect( mockCampaignService.searchCampaigns ).toHaveBeenCalledWith( expectedSiteID, underTest.keyword, underTest.selectedCategories, expectedCampaignTypesAndAffiliationStatuses, expectedCampaignTypesAndAffiliationStatuses );
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( underTest.campaigns ).not.toBeNull();
        expect( underTest.campaigns ).toBe( campaigns );
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
    } );

    it( 'Method search SHOULD set true on failed WHEN error occurred and error instance is Error', () => {
        //given
        const expectedCampaignTypesAndAffiliationStatuses: Checkbox[] = [];
        const expectedSiteID = 13;
        underTest.keyword = "keyword";
        underTest.selectedCategories = [];
        const error = new Error();
        spyOn( mockCheckboxFilterPipe, 'transform' ).and.returnValue( expectedCampaignTypesAndAffiliationStatuses );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteID );
        spyOn( mockCampaignService, 'searchCampaigns' ).and.returnValue( Observable.throw( error ) );
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.search();

        // then
        expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalled();
        expect( mockCampaignService.searchCampaigns ).toHaveBeenCalledWith( expectedSiteID, underTest.keyword, underTest.selectedCategories, expectedCampaignTypesAndAffiliationStatuses, expectedCampaignTypesAndAffiliationStatuses );
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( underTest.setCurrency ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
    } );

    it( 'Method search SHOULD set true on failed WHEN error occurred and error instance is Response and error status is 404', () => {
        //given
        const expectedCampaignTypesAndAffiliationStatuses: Checkbox[] = [];
        const expectedSiteID = 14;
        underTest.keyword = "keyword";
        underTest.selectedCategories = [];
        const expectedResponse = new Response( new ResponseOptions() );
        expectedResponse.status = 404;
        spyOn( mockCheckboxFilterPipe, 'transform' ).and.returnValue( expectedCampaignTypesAndAffiliationStatuses );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteID );
        spyOn( mockCampaignService, 'searchCampaigns' ).and.returnValue( Observable.throw( expectedResponse ) );
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.search();

        // then
        expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalled();
        expect( mockCampaignService.searchCampaigns ).toHaveBeenCalledWith( expectedSiteID, underTest.keyword, underTest.selectedCategories, expectedCampaignTypesAndAffiliationStatuses, expectedCampaignTypesAndAffiliationStatuses );
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( underTest.setCurrency ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
    } );

    it( 'Method search SHOULD set true on failed WHEN error occurred and error instance is Response and error status is 500', () => {
        //given
        const expectedCampaignTypesAndAffiliationStatuses: Checkbox[] = [];
        const expectedSiteID = 15;
        underTest.keyword = "keyword";
        underTest.selectedCategories = [];
        const expectedResponse = new Response( new ResponseOptions() );
        expectedResponse.status = 500;
        spyOn( mockCheckboxFilterPipe, 'transform' ).and.returnValue( expectedCampaignTypesAndAffiliationStatuses );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteID );
        spyOn( mockCampaignService, 'searchCampaigns' ).and.returnValue( Observable.throw( expectedResponse ) );
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.search();

        // then
        expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalled();
        expect( mockCampaignService.searchCampaigns ).toHaveBeenCalledWith( expectedSiteID, underTest.keyword, underTest.selectedCategories, expectedCampaignTypesAndAffiliationStatuses, expectedCampaignTypesAndAffiliationStatuses );
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( underTest.setCurrency ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
    } );
} );