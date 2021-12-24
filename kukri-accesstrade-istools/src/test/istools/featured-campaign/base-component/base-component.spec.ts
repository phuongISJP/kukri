import { HttpErrorResponse } from "@angular/common/http";
import { ComponentFactoryResolver } from '@angular/core';
import { inject, TestBed } from '@angular/core/testing';
import { Response, ResponseOptions } from "@angular/http";
import { ActivatedRoute, Params } from "@angular/router";
import { Observable, of, throwError } from 'rxjs'

import { Country, Item} from 'src/app/shared/models';
import {
    CampaignService,
    CountryService,
    PermissionService,
} from 'src/app/shared/services';
import { BaseComponent } from 'src/app/istools/featured-campaign/base-component';

class MockActivatedRoute {
    queryParams: Observable<Params> = null;
};

class MockComponentFactoryResolver {
}

class MockCampaignService {
    getFeaturedCampaigns( countryCode: string ): Observable<Item[]> {
        return null;
    }
}

class MockCountryService {
    getStaffCountryCode(): Observable<string> {
        return null;
    }

    getActiveCountries(): Observable<Country[]> {
        return null;
    }
}

class MockPermissionService {
    hasPermission(): Observable<any> {
        return null
    }

    isAllCountryDataAccessPermitted(): Observable<boolean> {
        return null;
    }
};

describe( 'BaseComponent Test', () => {
    let underTest: BaseComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockComponentFactoryResolver = new MockComponentFactoryResolver();
    const mockCampaignService = new MockCampaignService();
    const mockCountryService = new MockCountryService();
    const mockPermissionService = new MockPermissionService();
    let mockActivatedParameter: ActivatedRoute;
    let mockComponentFactoryResolverParameter: ComponentFactoryResolver;
    let mockCampaignServiceParameter: CampaignService;
    let mockCountryServiceParameter: CountryService;
    let mockPermissionParameter: PermissionService;

    const permissionErrorMessage: string = 'Failed to edit the featured campaign setting. Please try again.';
    const prefixErrorMessage: string = 'Failed to show the featured campaigns. Please try again.';
    const submitErrorMessage: string = 'Failed to submit the brand bidding settings. Please try again. ';
    const expectedErrorMessage: string = ' "Error message"';
    const errorParameter: {} = { error: "Error message" };
    const errorResponse = new HttpErrorResponse( errorParameter );
    const countryCode: string = 'MY';

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: ComponentFactoryResolver, useValue: mockComponentFactoryResolver },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: PermissionService, useValue: mockPermissionService },
            ]
        });
    });

    beforeEach( inject( [ ActivatedRoute, ComponentFactoryResolver, CampaignService, CountryService, PermissionService ],
        ( activatedRoute: ActivatedRoute,
            componentFactoryResolver: ComponentFactoryResolver,
            campaignService: CampaignService,
            countryService: CountryService,
            permissionService: PermissionService
        ) => {
            mockActivatedParameter = activatedRoute;
            mockComponentFactoryResolverParameter = componentFactoryResolver;
            mockCampaignServiceParameter = campaignService;
            mockCountryServiceParameter = countryService;
            mockPermissionParameter = permissionService;
            underTest = new BaseComponent( activatedRoute, componentFactoryResolver,
                    campaignService, countryService, permissionService );
        })
    );

    it( 'Method ngOnInit SHOULD call correct methods and set correct data WHEN staff has permission and query parameters is including coutnry code and can access all country data', () => {
        // given
        const urlParams: any = { 'countryCode': countryCode };
    
        const activeCountries: Country[] = [];

        underTest.isLoading = true;
        mockActivatedParameter.queryParams = of( urlParams );

        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( true ) );
        spyOn( mockPermissionService, 'isAllCountryDataAccessPermitted' ).and.returnValue( of( true ) );
        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( of( 'SG' ) );
        spyOn( mockCountryService, 'getActiveCountries' ).and.returnValue( of( activeCountries ) );
        spyOn( underTest, 'loadFeaturedCampaigns' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.selectedCountryCode ).toBe( countryCode );
        expect( underTest.activeCountryCode ).toBe( countryCode );
        expect( underTest.activeCountries ).toEqual( activeCountries );
        expect( underTest.loadFeaturedCampaigns ).toHaveBeenCalledWith( countryCode );
    } );

    it( 'Method ngOnInit SHOULD call correct methods and set correct data WHEN staff has permission and query parameters is not including coutnry code and can access all country data', () => {
        // given
        const urlParams: any = {};
        const countryCodeSg = 'SG'
        const activeCountries: Country[] = [];

        underTest.isLoading = true;
        mockActivatedParameter.queryParams = of( urlParams );

        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( true ) );
        spyOn( mockPermissionService, 'isAllCountryDataAccessPermitted' ).and.returnValue( of( true ) );
        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( of( countryCodeSg ) );
        spyOn( mockCountryService, 'getActiveCountries' ).and.returnValue( of( activeCountries ) );
        spyOn( underTest, 'loadFeaturedCampaigns' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.selectedCountryCode ).toBe( countryCodeSg );
        expect( underTest.activeCountryCode ).toBe( countryCodeSg );
        expect( underTest.activeCountries ).toEqual( activeCountries );
        expect( underTest.loadFeaturedCampaigns ).toHaveBeenCalledWith( countryCodeSg );
    } );

    it( 'Method ngOnInit SHOULD call correct methods and set correct data WHEN staff has permission and can not access all country data and active country is including staff country code', () => {
        // given
        const urlParams: any = {};
        const countryCodeTh = 'TH'
        const country: Country = new Country();
        country.code = countryCodeTh;
        const activeCountries: Country[] = [];
        activeCountries.push( country );

        underTest.isLoading = true;
        mockActivatedParameter.queryParams = of( urlParams );

        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( true ) );
        spyOn( mockPermissionService, 'isAllCountryDataAccessPermitted' ).and.returnValue( of( false ) );
        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( of( countryCodeTh ) );
        spyOn( mockCountryService, 'getActiveCountries' ).and.returnValue( of( activeCountries ) );
        spyOn( underTest, 'loadFeaturedCampaigns' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.selectedCountryCode ).toBe( countryCodeTh );
        expect( underTest.activeCountryCode ).toBe( countryCodeTh );
        expect( underTest.activeCountries ).toEqual( activeCountries );
        expect( underTest.loadFeaturedCampaigns ).toHaveBeenCalledWith( countryCodeTh );
    } );

    it( 'Method ngOnInit SHOULD call handleError method WHEN hasPermission method throws an exception', () => {
        // given
        underTest.isLoading = true;
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( throwError( errorResponse ) );
        spyOn( mockPermissionService, 'isAllCountryDataAccessPermitted' ).and.stub();
        spyOn( mockCountryService, 'getStaffCountryCode' ).and.stub()
        spyOn( mockCountryService, 'getActiveCountries' ).and.stub()
        spyOn( underTest, 'loadFeaturedCampaigns' ).and.stub();
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.handleError ).toHaveBeenCalledWith( permissionErrorMessage + ' <br><br>' + expectedErrorMessage );
        expect( mockPermissionService.isAllCountryDataAccessPermitted ).not.toHaveBeenCalled();
        expect( mockCountryService.getStaffCountryCode ).not.toHaveBeenCalled();
        expect( mockCountryService.getActiveCountries ).not.toHaveBeenCalled();
        expect( underTest.loadFeaturedCampaigns ).not.toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD call handleError method WHEN staff does not have permission', () => {
        // given
        underTest.isLoading = true;
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( false ) );
        spyOn( mockPermissionService, 'isAllCountryDataAccessPermitted' ).and.stub();
        spyOn( mockCountryService, 'getStaffCountryCode' ).and.stub()
        spyOn( mockCountryService, 'getActiveCountries' ).and.stub()
        spyOn( underTest, 'loadFeaturedCampaigns' ).and.stub();
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.handleError ).toHaveBeenCalledWith( permissionErrorMessage );
        expect( mockPermissionService.isAllCountryDataAccessPermitted ).not.toHaveBeenCalled();
        expect( mockCountryService.getStaffCountryCode ).not.toHaveBeenCalled();
        expect( mockCountryService.getActiveCountries ).not.toHaveBeenCalled();
        expect( underTest.loadFeaturedCampaigns ).not.toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD call handleError method WHEN staff has permission and isAllCountryDataAccessPermitted method throws an exception', () => {
        // given
        underTest.isLoading = true;
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( true ) );
        spyOn( mockPermissionService, 'isAllCountryDataAccessPermitted' ).and.returnValue( throwError( errorResponse ) );
        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( of(countryCode) );
        spyOn( mockCountryService, 'getActiveCountries' ).and.returnValue( [] );
        spyOn( underTest, 'loadFeaturedCampaigns' ).and.stub();
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.handleError ).toHaveBeenCalledWith( prefixErrorMessage + ' <br><br>' + expectedErrorMessage );
        expect( mockCountryService.getStaffCountryCode ).toHaveBeenCalled();
        expect( mockCountryService.getActiveCountries ).toHaveBeenCalled();
        expect( underTest.loadFeaturedCampaigns ).not.toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD call handleError method WHEN staff has permission and getStaffCountryCode method throws an exception', () => {
        // given
        underTest.isLoading = true;
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( true ) );
        spyOn( mockPermissionService, 'isAllCountryDataAccessPermitted' ).and.returnValue( of( true ) );
        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( throwError( errorResponse ) );
        spyOn( mockCountryService, 'getActiveCountries' ).and.returnValue( [] );
        spyOn( underTest, 'loadFeaturedCampaigns' ).and.stub();
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.handleError ).toHaveBeenCalledWith( prefixErrorMessage + ' <br><br>' + expectedErrorMessage );
        expect( mockPermissionService.isAllCountryDataAccessPermitted ).toHaveBeenCalled();
        expect( mockCountryService.getActiveCountries ).toHaveBeenCalled();
        expect( underTest.loadFeaturedCampaigns ).not.toHaveBeenCalled();
    } );

    it( 'Method handleError SHOULD set error message WHEN called', () => {
        // when
        underTest.handleError( expectedErrorMessage );

        // then
        expect( underTest.errorMessage ).toBe( expectedErrorMessage );
    } );

    it( 'Method loadFeaturedCampaigns SHOULD call correct method and set correct data method WHEN featured campaigns is found', () => {
        // given
        const campaignId1: number = 111;
        const campaignId2: number = 222;
        const campaingName1: string = "campaingName1";
        const campaingName2: string = "campaingName2";
        const featuredCampaign1: Item = new Item( campaingName1, campaignId1 );
        const featuredCampaign2: Item = new Item( campaingName2, campaignId2 );
        const featuredCampaign3: Item = new Item( '', 0 );
        const featuredCampaigns: Item[] = [ featuredCampaign1, featuredCampaign2, featuredCampaign3 ];

        underTest.isLoading = true;
        spyOn( mockCampaignService, 'getFeaturedCampaigns' ).and.returnValue( of( featuredCampaigns ) );
        spyOn( underTest, 'loadComponent' ).and.stub();

        // when
        underTest.loadFeaturedCampaigns( countryCode );

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.featuredCampaigns.length ).toBe( 2 );
        expect( underTest.featuredCampaigns[0].campaignName ).toBe( '[111] campaingName1' );
        expect( underTest.featuredCampaigns[0].campaignId ).toBe( campaignId1 );
        expect( underTest.featuredCampaigns[1].campaignName ).toBe( '[222] campaingName2' );
        expect( underTest.featuredCampaigns[1].campaignId ).toBe( campaignId2 );
        expect( mockCampaignService.getFeaturedCampaigns ).toHaveBeenCalledWith( countryCode );
        expect( underTest.loadComponent ).toHaveBeenCalled();
    } );

    it( 'Method loadFeaturedCampaigns SHOULD call handleError method and set correct data method WHEN getFeaturedCampaigns method throws an exception', () => {
        // given
        spyOn( mockCampaignService, 'getFeaturedCampaigns' ).and.returnValue( throwError( errorResponse ) );
        spyOn( underTest, 'handleError' ).and.stub();
        spyOn( underTest, 'loadComponent' ).and.stub();

        // when
        underTest.loadFeaturedCampaigns( countryCode );

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.featuredCampaigns.length ).toBe( 0 );
        expect( underTest.handleError ).toHaveBeenCalledWith( prefixErrorMessage + ' <br><br>' + expectedErrorMessage );
        expect( mockCampaignService.getFeaturedCampaigns ).toHaveBeenCalledWith( countryCode );
        expect( underTest.loadComponent ).not.toHaveBeenCalled();
    } );

    it( 'Method showTab SHOULD call correct methods and set correct data WHEN called', () => {
        // given
        spyOn( underTest, 'loadFeaturedCampaigns' ).and.stub();

        // when
        underTest.showTab( countryCode );

        // then
        expect( underTest.loadFeaturedCampaigns ).toHaveBeenCalledWith( countryCode );
    } );
});