import { inject, TestBed } from "@angular/core/testing";
import { ActivatedRoute, Router } from "@angular/router";
import { Observable, of, throwError } from "rxjs/index";
import {
    CampaignService,
    CountryService,
    PermissionService
} from "../../../../app/shared/";
import { CampaignSettingBaseComponent } from "../../../../app/istools/referral/campaign-setting/campaign-setting.base.component";
import { ReferralActionModel } from "../../../../app/shared/models/referral/referral-action.model";
import { ReferralCampaignSettingModel } from "../../../../app/shared/models/referral/referral-campaign-setting.model";

class MockCountryService {
    getPermittedCountries() {
    }

    getStaffCountryCode() {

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

    getCampaignReferralSetting() {

    }

    getCampaignName() {

    }
}

class MockRouter {

}

describe( 'CampaignSettingComponent test', () => {
    let underTest: CampaignSettingBaseComponent;
    const mockCountryService = new MockCountryService();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockPermissionService = new MockPermissionService();
    const mockRouter = new MockRouter();
    const referralActionsClick: ReferralActionModel = new ReferralActionModel( 'CLICKS' );
    const expectedReferralActionsClick: ReferralActionModel[] = [referralActionsClick];

    const referralActionsApprovedConversions: ReferralActionModel = new ReferralActionModel( 'APPROVED_CONVERSIONS' );
    const expectedReferralActionsApprovedConversions: ReferralActionModel[] = [referralActionsApprovedConversions];

    const referralActionsApprovedPublisherReward: ReferralActionModel = new ReferralActionModel( 'APPROVED_PUBLISHER_REWARD' );
    const expectedReferralActionsApprovedPublisherReward: ReferralActionModel[] = [referralActionsApprovedPublisherReward];


    const prefixErrorMessage: string = 'Failed to show the referral campaign settings. Please try again.';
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
            underTest = new CampaignSettingBaseComponent( countryService, campaignService, permissionService, router, route );
        } ) );

    it( 'Method ngOnInit SHOULD call setReferralSetting method and set isPermittedToEdit true WHEN staff has permission', () => {
        // given
        underTest.isPermittedToEdit = false;
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( true ) );
        spyOn( underTest, 'setReferralSetting' ).and.stub();
        spyOn( underTest, 'redirectToDetailPage' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isPermittedToEdit ).toBe( true );
        expect( underTest.setReferralSetting ).toHaveBeenCalled();
        expect( underTest.redirectToDetailPage ).not.toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD call setReferralSetting method and set isPermittedToEdit false WHEN staff does not has permission and isDetailPage is true', () => {
        // given
        underTest.isDetailPage = true;
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( false ) );
        spyOn( underTest, 'setReferralSetting' ).and.stub();
        spyOn( underTest, 'redirectToDetailPage' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isPermittedToEdit ).toBe( false );
        expect( underTest.setReferralSetting ).toHaveBeenCalled();
        expect( underTest.redirectToDetailPage ).not.toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD call redirectToDetailPage method and set isPermittedToEdit false WHEN staff does not has permission and isDetailPage is false', () => {
        // given
        underTest.isDetailPage = false;
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( false ) );
        spyOn( underTest, 'setReferralSetting' ).and.stub();
        spyOn( underTest, 'redirectToDetailPage' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isPermittedToEdit ).toBe( false );
        expect( underTest.setReferralSetting ).not.toHaveBeenCalled();
        expect( underTest.redirectToDetailPage ).toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD call setErrorLogMessage method WHEN hasPermission throws an exception', () => {
        // given
        const errorMessage: string = "error";
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( throwError( new Error( errorMessage ) ) );
        spyOn( underTest, 'setReferralSetting' ).and.stub();
        spyOn( underTest, 'redirectToDetailPage' ).and.stub();
        spyOn( underTest, 'setErrorLogMessage' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.setReferralSetting ).not.toHaveBeenCalled();
        expect( underTest.redirectToDetailPage ).not.toHaveBeenCalled();
        expect( underTest.setErrorLogMessage ).toHaveBeenCalledWith( prefixErrorMessage + '<br><br>' + errorMessage );
    } );

    it( 'Method setReferralSetting SHOULD call getStaffCountryCode and setCampaignReferralSetting method and set correct selected country code WHEN selectedCountryCode is undefined and staff country code found ', () => {
        // given
        const expectedCountryCode: string = 'VN';
        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( of( expectedCountryCode ) );
        spyOn( underTest, 'setCampaignReferralSetting' ).and.stub();

        // when
        underTest.setReferralSetting();

        // then
        expect( underTest.selectedCountryCode ).toBe( expectedCountryCode );
        expect( underTest.setCampaignReferralSetting ).toHaveBeenCalled();
    } );

    it( 'Method setReferralSetting SHOULD call setCampaignReferralSetting and not call getStaffCountryCode method WHEN selectedCountryCode is defined', () => {
        // given
        const expectedCountryCode: string = 'VN';
        underTest.selectedCountryCode = expectedCountryCode;
        spyOn( mockCountryService, 'getStaffCountryCode' ).and.stub();
        spyOn( underTest, 'setCampaignReferralSetting' ).and.stub();

        // when
        underTest.setReferralSetting();

        // then
        expect( underTest.selectedCountryCode ).toBe( expectedCountryCode );
        expect( underTest.setCampaignReferralSetting ).toHaveBeenCalled();
        expect( mockCountryService.getStaffCountryCode ).not.toHaveBeenCalled();
    } );

    it( 'Method extractRefereeActions SHOULD set correct data and not call increaseActionsElements WHEN isDetailPage is true', () => {
        // given
        underTest.isDetailPage = true;
        spyOn( underTest, 'getReferralActionBy' ).and.callFake( data => {
            let referralAction: ReferralActionModel = new ReferralActionModel( data );
            return [referralAction];
        } );
        spyOn( underTest, 'increaseActionsElements' ).and.stub();

        // when
        underTest.extractRefereeActions();

        // then
        expect( underTest.referralActionsClick ).toEqual( expectedReferralActionsClick );
        expect( underTest.referralActionsApprovedConversions ).toEqual( expectedReferralActionsApprovedConversions );
        expect( underTest.referralActionsApprovedPublisherReward ).toEqual( expectedReferralActionsApprovedPublisherReward );
        expect( underTest.getReferralActionBy ).toHaveBeenCalledTimes( 3 );
        expect( underTest.increaseActionsElements ).not.toHaveBeenCalled();
    } );

    it( 'Method extractRefereeActions SHOULD set correct data and call increaseActionsElements WHEN isDetailPage is false', () => {
        // given
        underTest.isDetailPage = false;
        spyOn( underTest, 'getReferralActionBy' ).and.callFake( data => {
            let referralAction: ReferralActionModel = new ReferralActionModel( data );
            return [referralAction];
        } );
        spyOn( underTest, 'increaseActionsElements' ).and.stub();

        // when
        underTest.extractRefereeActions();

        // then
        expect( underTest.referralActionsClick ).toEqual( expectedReferralActionsClick );
        expect( underTest.referralActionsApprovedConversions ).toEqual( expectedReferralActionsApprovedConversions );
        expect( underTest.referralActionsApprovedPublisherReward ).toEqual( expectedReferralActionsApprovedPublisherReward );
        expect( underTest.getReferralActionBy ).toHaveBeenCalledTimes( 3 );
        expect( underTest.increaseActionsElements ).toHaveBeenCalled();
    } );

    it( 'Method getReferralActionBy SHOULD return correct data WHEN referralCampaignSetting has data', () => {
        // given
        underTest.referralCampaignSetting = new ReferralCampaignSettingModel();
        underTest.referralCampaignSetting.refereeActions = [
            referralActionsClick,
            referralActionsApprovedConversions,
            referralActionsApprovedPublisherReward
        ];

        // when
        const actual: ReferralActionModel[] = underTest.getReferralActionBy( 'CLICKS' );

        // then
        expect( actual ).toEqual( [referralActionsClick] );
    } );

    it( 'Method getReferralActionBy SHOULD return empty data WHEN refereeActions does not have data', () => {
        // given
        underTest.referralCampaignSetting = new ReferralCampaignSettingModel();
        underTest.referralCampaignSetting.refereeActions = [];

        // when
        const actual: ReferralActionModel[] = underTest.getReferralActionBy( 'CLICKS' );

        // then
        expect( actual ).toEqual( [] );
    } );

    it( 'Method getReferralActionBy SHOULD return empty data WHEN refereeActions is null', () => {
        // given
        underTest.referralCampaignSetting = new ReferralCampaignSettingModel();
        underTest.referralCampaignSetting.refereeActions = null;

        // when
        const actual: ReferralActionModel[] = underTest.getReferralActionBy( 'CLICKS' );

        // then
        expect( actual ).toEqual( [] );
    } );

    it( 'Method getReferralActionBy SHOULD return empty data WHEN referralCampaignSetting is null', () => {
        // given
        underTest.referralCampaignSetting = null;

        // when
        const actual: ReferralActionModel[] = underTest.getReferralActionBy( 'CLICKS' );

        // then
        expect( actual ).toEqual( [] );
    } );

    it( 'Method setCampaignReferralSetting SHOULD set correct data WHEN getCampaignReferralSetting return data', () => {
        // given
        underTest.selectedCountryCode = 'VN';
        const expectedCampaignReferralSettingDetail: ReferralCampaignSettingModel = new ReferralCampaignSettingModel();
        expectedCampaignReferralSettingDetail.campaignId = 123;
        expectedCampaignReferralSettingDetail.countryCode = 'VN';
        expectedCampaignReferralSettingDetail.period = 345;
        expectedCampaignReferralSettingDetail.refereeActions = [
            referralActionsClick,
            referralActionsApprovedConversions,
            referralActionsApprovedPublisherReward
        ];
        spyOn( mockCampaignService, 'getCampaignReferralSetting' ).and.returnValue( of( expectedCampaignReferralSettingDetail ) );
        spyOn( underTest, 'extractRefereeActions' ).and.stub();
        spyOn( underTest, 'setCampaignName' ).and.stub();

        // when
        underTest.setCampaignReferralSetting();

        // then
        expect( underTest.referralCampaignSetting ).toEqual( expectedCampaignReferralSettingDetail );
        expect( underTest.extractRefereeActions ).toHaveBeenCalled();
        expect( underTest.setCampaignName ).toHaveBeenCalled();
        expect( underTest.errorMessage ).toBe( '' );
        expect( underTest.isLoading ).toBe( false );
    } );

    it( 'Method setCampaignReferralSetting SHOULD set correct data and error message WHEN getCampaignReferralSetting throws an exception', () => {
        // given
        underTest.selectedCountryCode = 'VN';
        const expectedErrorMessage: string = 'Error';
        spyOn( mockCampaignService, 'getCampaignReferralSetting' ).and.returnValue( throwError( new Error( expectedErrorMessage ) ) );
        spyOn( underTest, 'extractRefereeActions' ).and.stub();
        spyOn( underTest, 'setCampaignName' ).and.stub();

        // when
        underTest.setCampaignReferralSetting();

        // then
        expect( underTest.referralCampaignSetting ).toBeNull();
        expect( underTest.extractRefereeActions ).not.toHaveBeenCalled();
        expect( underTest.setCampaignName ).not.toHaveBeenCalled();
        expect( underTest.errorMessage ).toBe( prefixErrorMessage + '<br><br>' + expectedErrorMessage );
        expect( underTest.isLoading ).toBe( false );
    } );

    it( 'Method setCampaignName SHOULD set correct campaign name WHEN getCampaignName returns data', () => {
        // given
        const campaignId: number = 123;
        const expectedCampaignName: string = 'CampaignName';
        spyOn( mockCampaignService, 'getCampaignName' ).and.returnValue( of( expectedCampaignName ) );

        // when
        underTest.setCampaignName( campaignId );

        // then
        expect( underTest.campaignName ).toBe( expectedCampaignName );
    } );

    it( 'Method setCampaignName SHOULD set correct error message WHEN getCampaignName throws an exception', () => {
        // given
        const expectedErrorMessage: string = 'Error';
        const campaignId: number = 123;
        spyOn( mockCampaignService, 'getCampaignName' ).and.returnValue( throwError( new Error( expectedErrorMessage ) ) );

        // when
        underTest.setCampaignName( campaignId );

        // then
        expect( underTest.campaignName ).toBe( '' );
        expect( underTest.errorMessage ).toBe( 'Campaign Name not found' + '<br><br>' + expectedErrorMessage );
    } );

    it( 'Method increaseActionElementsToMax SHOULD set correct data size WHEN called', () => {
        // given
        underTest.referralCampaignSetting = new ReferralCampaignSettingModel();
        underTest.referralCampaignSetting.refereeActions = expectedReferralActionsApprovedConversions;

        // when
        underTest.increaseActionElementsToMax( expectedReferralActionsApprovedConversions );

        // then
        expect( underTest.referralCampaignSetting.refereeActions.length ).toBe( 10 );
    } );

} );