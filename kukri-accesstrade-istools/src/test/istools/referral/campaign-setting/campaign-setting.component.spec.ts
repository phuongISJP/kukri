import { inject, TestBed } from "@angular/core/testing";
import { ActivatedRoute, Router } from "@angular/router";
import { Observable, of, throwError } from "rxjs/index";
import {
    CampaignService,
    CountryService,
    PermissionService
} from "../../../../app/shared/";
import { CampaignSettingComponent } from "../../../../app/istools/referral/campaign-setting/campaign-setting.component";
import { CampaignSettingBaseComponent } from "../../../../app/istools/referral/campaign-setting/campaign-setting.base.component";

class MockCountryService {
    getPermittedCountries() {
    }
}

class MockPermissionService {
    hasPermission(): Observable<any> {
        return of( null );
    }
}

class MockActivatedRoute {
}

class MockCampaignService {
}

class MockRouter {
}

describe( 'CampaignSettingComponent test', () => {
    let underTest: CampaignSettingComponent;
    let detailsComponentRef: CampaignSettingBaseComponent;
    const mockCountryService = new MockCountryService();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockPermissionService = new MockPermissionService();
    const mockRouter = new MockRouter();
    const countries = [{ code: "ID", name: "Indonesia", zoneId: "Asia/Jakarta" },
        { code: "SG", name: "Singapore", zoneId: "Asia/Singapore" }];

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CountryService, useValue: mockCountryService },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: Router, useValue: mockRouter },
            ]
        } );
    } );

    beforeEach( inject( [CountryService, ActivatedRoute, PermissionService, CampaignService, Router],
        ( countryService: CountryService, route: ActivatedRoute, permissionService: PermissionService, campaignService: CampaignService, router: Router ) => {
            underTest = new CampaignSettingComponent( countryService, permissionService );
            detailsComponentRef = new CampaignSettingBaseComponent( countryService, campaignService, permissionService, router, route );
        } ) );

    it( 'Method ngOnInit SHOULD call getPermittedCountries method WHEN staff has permission', () => {
        // given
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( true ) );
        spyOn( underTest, 'getPermittedCountries' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.getPermittedCountries ).toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD not call getPermittedCountries method WHEN staff has no permission', () => {
        // given
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( false ) );
        spyOn( underTest, 'getPermittedCountries' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.getPermittedCountries ).not.toHaveBeenCalled();
    } );

    it( 'Method getPermittedCountries SHOULD set correct countries WHEN no error occurred', () => {
        // given
        spyOn( mockCountryService, 'getPermittedCountries' ).and.returnValue( of( countries ) );

        // when
        underTest.getPermittedCountries();

        // then
        expect( mockCountryService.getPermittedCountries ).toHaveBeenCalled();
        expect( underTest.countries ).toBe( countries );
        expect( underTest.isLoading ).toBe( false );
    } );

    it( 'Method getPermittedCountries SHOULD true on failed WHEN error occurred', () => {
        // given
        spyOn( mockCountryService, 'getPermittedCountries' ).and.returnValue( throwError( new Error( 'error' ) ) );

        // when
        underTest.getPermittedCountries();

        // then
        expect( mockCountryService.getPermittedCountries ).toHaveBeenCalled();
        expect( underTest.countries ).toEqual( [] );
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.isLoading ).toBe( false );
    } );

    it( 'Method selectCountryTab SHOULD set correct countryCode and call setContents WHEN called', () => {
        // given
        underTest.componentReference = detailsComponentRef;
        spyOn( underTest.componentReference, 'setCampaignReferralSetting' ).and.stub();
        spyOn( underTest.componentReference, 'extractRefereeActions' ).and.stub();

        // when
        underTest.selectCountryTab( 'ID' );

        // then
        expect( underTest.componentReference.selectedCountryCode ).toEqual( 'ID' );
        expect( underTest.componentReference.setCampaignReferralSetting ).toHaveBeenCalled();
        expect( underTest.componentReference.extractRefereeActions ).toHaveBeenCalled();
    } );

    afterEach(() => {
        TestBed.resetTestingModule();
    });
} );