import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';
import {
    CampaignResultDetailModel,
    CampaignService,
    CountryService,
    PermissionService,
    ReferralActionModel,
    ReferralCampaignSettingModel,
    RewardTypeModule
} from '../../../../app';
import {
    CampaignSettingBaseComponent
} from '../../../../app/istools/referral/campaign-setting/campaign-setting.base.component';
import { HttpErrorResponse } from '@angular/common/http';

class MockCountryService {
    getPermittedCountries() {
    }

    getStaffCountryCode(): Observable<any> {
        return of( 'VN' );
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

    getCampaignReferralSetting(): Observable<any> {
        return of( new ReferralCampaignSettingModel() );
    }

    getCampaignName(): Observable<any> {
        return of( 'CampaignName' );
    }

    getResultIds(): Observable<any> {
        return of( [new CampaignResultDetailModel( 'name', 1, 'rewardType' )] );
    }
}

class MockRouter {
}

describe( 'CampaignSettingBaseComponent test', () => {
    let underTest: CampaignSettingBaseComponent;
    const mockCountryService = new MockCountryService();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockPermissionService = new MockPermissionService();
    const mockRouter = new MockRouter();

    const referralActionsClick: ReferralActionModel = new ReferralActionModel( 'CLICKS' );
    let expectedReferralActionsClick: ReferralActionModel[] = [];

    const referralActionsApprovedConversions: ReferralActionModel = new ReferralActionModel( 'APPROVED_CONVERSIONS' );
    let expectedReferralActionsApprovedConversions: ReferralActionModel[] = [];

    const referralActionsApprovedPublisherReward: ReferralActionModel = new ReferralActionModel( 'APPROVED_PUBLISHER_REWARD' );
    let expectedReferralActionsApprovedPublisherReward: ReferralActionModel[] = [];

    const prefixErrorMessage = 'Failed to show the referral campaign settings. Please try again. ';

    const expectedErrorMessage = ' "Error message"';
    const errorParameter: {} = { error: 'Error message' };
    const errorResponse = new HttpErrorResponse( errorParameter );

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
            underTest.referralCampaignSetting = new ReferralCampaignSettingModel();
            underTest.campaignResultDetails = [];
            underTest.referralCampaignSetting.refereeActions = [
                referralActionsClick,
                referralActionsApprovedConversions,
                referralActionsApprovedPublisherReward
            ];

            expectedReferralActionsClick = [referralActionsClick];
            expectedReferralActionsApprovedConversions = [referralActionsApprovedConversions];
            expectedReferralActionsApprovedPublisherReward = [referralActionsApprovedPublisherReward];

            underTest.availableCampaignResultForRefereeForClick = [];
            underTest.availableCampaignResultForRefereeForApprovedConversion = [];
            underTest.availableCampaignResultForReferrerForApprovedPublisherReward = [];
            underTest.availableCampaignResultForRefereeForClick = [];
            underTest.availableCampaignResultForRefereeForApprovedConversion = [];
            underTest.availableCampaignResultForRefereeForApprovedPublisherReward = [];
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
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( throwError( errorResponse ) );
        spyOn( underTest, 'setReferralSetting' ).and.stub();
        spyOn( underTest, 'redirectToDetailPage' ).and.stub();
        spyOn( underTest, 'setErrorLogMessage' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.setReferralSetting ).not.toHaveBeenCalled();
        expect( underTest.redirectToDetailPage ).not.toHaveBeenCalled();
        expect( underTest.setErrorLogMessage ).toHaveBeenCalledWith( prefixErrorMessage + '<br><br>' + expectedErrorMessage );
    } );

    it( 'Method setReferralSetting SHOULD call getStaffCountryCode and setCampaignReferralSetting method and set correct selected country code WHEN selectedCountryCode is undefined and staff country code found ', () => {
        // given
        const expectedCountryCode = 'VN';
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
        const expectedCountryCode = 'VN';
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

    it( 'Method setCampaignResultIds SHOULD set correct campaignResultDetails and call correct methods WHEN get result Ids successfully ', () => {
        // given
        underTest.campaignResultDetails = [];
        const campaignResultDetail: CampaignResultDetailModel = new CampaignResultDetailModel( 'name', 1, 'rewardType' );
        const expectedCampaignResultDetails: CampaignResultDetailModel[] = [campaignResultDetail];
        spyOn( mockCampaignService, 'getResultIds' ).and.returnValue( of( expectedCampaignResultDetails ) );
        spyOn( underTest, 'addEmptyOptionToResultIds' ).and.stub();
        spyOn( underTest, 'setNameAsIdForCampaignDetails' ).and.stub();
        spyOn( underTest, 'setRefereeAvailableCampaignResult' ).and.stub();

        // when
        underTest.setCampaignResultIds();

        // then
        expect( expectedCampaignResultDetails ).toEqual( underTest.campaignResultDetails );
        expect( underTest.addEmptyOptionToResultIds ).toHaveBeenCalled();
        expect( underTest.setRefereeAvailableCampaignResult ).toHaveBeenCalled();
        expect( underTest.setNameAsIdForCampaignDetails ).toHaveBeenCalled();
    } );

    it( 'Method setCampaignResultIds SHOULD not set campaignResultDetails and not call methods setRefereeAvailableCampaignResult and setNameAsIdForCampaignDetails WHEN get result Ids failed', () => {
        // given
        underTest.campaignResultDetails = null;
        spyOn( mockCampaignService, 'getResultIds' ).and.returnValue( throwError( errorResponse ) );
        spyOn( underTest, 'addEmptyOptionToResultIds' ).and.stub();
        spyOn( underTest, 'setNameAsIdForCampaignDetails' ).and.stub();
        spyOn( underTest, 'setRefereeAvailableCampaignResult' ).and.stub();
        spyOn( underTest, 'setErrorLogMessage' ).and.stub();

        // when
        underTest.setCampaignResultIds();

        // then
        expect( underTest.campaignResultDetails ).toBeNull();
        expect( underTest.addEmptyOptionToResultIds ).not.toHaveBeenCalled();
        expect( underTest.setRefereeAvailableCampaignResult ).not.toHaveBeenCalled();
        expect( underTest.setNameAsIdForCampaignDetails ).not.toHaveBeenCalled();
        expect( underTest.setErrorLogMessage ).toHaveBeenCalledWith( 'Failed to get result Ids ' + '<br><br>' + expectedErrorMessage );
    } );

    it( 'Method extractRefereeActions SHOULD set correct data and not call increaseActionsElements WHEN isDetailPage is true', () => {
        // given
        underTest.isDetailPage = true;
        spyOn( underTest, 'getReferralActionBy' ).and.callFake( data => {
            const referralAction: ReferralActionModel = new ReferralActionModel( data );
            return [referralAction];
        } );
        spyOn( underTest, 'increaseActionsElements' ).and.stub();
        spyOn( underTest, 'setCampaignResultIds' ).and.stub();

        // when
        underTest.extractRefereeActions();

        // then
        expect( underTest.getReferralActionBy ).toHaveBeenCalledTimes( 3 );
        expect( underTest.increaseActionsElements ).not.toHaveBeenCalled();
        expect( underTest.setCampaignResultIds ).not.toHaveBeenCalled();
    } );

    it( 'Method extractRefereeActions SHOULD set correct data and call increaseActionsElements WHEN isDetailPage is false', () => {
        // given
        underTest.isDetailPage = false;
        spyOn( underTest, 'getReferralActionBy' ).and.callFake( data => {
            const referralAction: ReferralActionModel = new ReferralActionModel( data );
            return [referralAction];
        } );
        spyOn( underTest, 'increaseActionsElements' ).and.stub();
        spyOn( underTest, 'setCampaignResultIds' ).and.stub();

        // when
        underTest.extractRefereeActions();

        // then
        expect( underTest.referralActionsClick ).toEqual( expectedReferralActionsClick );
        expect( underTest.referralActionsApprovedConversions ).toEqual( expectedReferralActionsApprovedConversions );
        expect( underTest.referralActionsApprovedPublisherReward ).toEqual( expectedReferralActionsApprovedPublisherReward );
        expect( underTest.getReferralActionBy ).toHaveBeenCalledTimes( 3 );
        expect( underTest.increaseActionsElements ).toHaveBeenCalled();
        expect( underTest.setCampaignResultIds ).toHaveBeenCalled();
    } );

    it( 'Method getReferralActionBy SHOULD return correct data WHEN referralCampaignSetting has data', () => {
        // given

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
        expectedCampaignReferralSettingDetail.isInfluencerReferralEnabled = true;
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
        spyOn( mockCampaignService, 'getCampaignReferralSetting' ).and.returnValue( throwError( errorResponse ) );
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
        const campaignId = 123;
        const expectedCampaignName = 'CampaignName';
        spyOn( mockCampaignService, 'getCampaignName' ).and.returnValue( of( expectedCampaignName ) );

        // when
        underTest.setCampaignName( campaignId );

        // then
        expect( underTest.campaignName ).toBe( expectedCampaignName );
    } );

    it( 'Method setCampaignName SHOULD set correct error message WHEN getCampaignName throws an exception', () => {
        // given
        const campaignId = 123;
        spyOn( mockCampaignService, 'getCampaignName' ).and.returnValue( throwError( errorResponse ) );

        // when
        underTest.setCampaignName( campaignId );

        // then
        expect( underTest.campaignName ).toBe( '' );
        expect( underTest.errorMessage ).toBe( 'Campaign Name not found ' + '<br><br>' + expectedErrorMessage );
    } );

    it( 'Method increaseActionElementsToMax SHOULD set correct data size WHEN called', () => {
        // given
        underTest.referralCampaignSetting = new ReferralCampaignSettingModel();
        underTest.referralCampaignSetting.refereeActions = expectedReferralActionsApprovedConversions;
        const actionName = 'CLICK';

        // when
        underTest.increaseActionElementsToMax( expectedReferralActionsApprovedConversions, actionName );

        // then
        expect( underTest.referralCampaignSetting.refereeActions.length ).toBe( 10 );
    } );

    it( 'Method setRefereeAvailableCampaignResult SHOULD set correct value for variable WHEN called ', () => {
        // given
        underTest.campaignResultDetails = [
            new CampaignResultDetailModel( 'click', 0, RewardTypeModule.CPC ),
            new CampaignResultDetailModel( 'cpa_fixed', 1, RewardTypeModule.CPA_FIXED ),
            new CampaignResultDetailModel( 'cpa_sales', 2, RewardTypeModule.CPA_SALES )
        ];
        const campaignResultDetailForPublisherReward: CampaignResultDetailModel[] = [
            new CampaignResultDetailModel( 'cpa_fixed', 1, RewardTypeModule.CPA_FIXED ),
            new CampaignResultDetailModel( 'cpa_sales', 2, RewardTypeModule.CPA_SALES ),
        ];
        const campaignResultDetailForClick: CampaignResultDetailModel[] = [
            new CampaignResultDetailModel( 'cpa_fixed', 1, RewardTypeModule.CPA_FIXED )
        ];

        spyOn( underTest, 'getCampaignResultDetailsExceptRewardType' ).and.callThrough();

        // when
        underTest.setRefereeAvailableCampaignResult();

        // then
        expect( campaignResultDetailForClick ).toEqual( underTest.availableCampaignResultForRefereeForClick );
        expect( campaignResultDetailForClick ).toEqual( underTest.availableCampaignResultForRefereeForApprovedConversion );
        expect( campaignResultDetailForPublisherReward ).toEqual( underTest.availableCampaignResultForReferrerForApprovedPublisherReward );

        expect( campaignResultDetailForPublisherReward ).toEqual( underTest.availableCampaignResultForRefereeForApprovedPublisherReward );
        expect( campaignResultDetailForClick ).toEqual( underTest.availableCampaignResultForRefereeForClick );
        expect( campaignResultDetailForClick ).toEqual( underTest.availableCampaignResultForRefereeForApprovedConversion );
    } );

    it( 'Method getCampaignResultDetailsExceptRewardType SHOULD return correct data WHEN called', () => {
        // given
        const campaignResultDetailModel1: CampaignResultDetailModel = new CampaignResultDetailModel( 'test1', 123, RewardTypeModule.CPC );
        const campaignResultDetailModel2: CampaignResultDetailModel = new CampaignResultDetailModel( 'test1', 124, RewardTypeModule.CPA_FIXED );
        const campaignResultDetailModel3: CampaignResultDetailModel = new CampaignResultDetailModel( 'test1', 125, RewardTypeModule.CPA_SALES );
        const campaignResultDetails: CampaignResultDetailModel[] = [
            campaignResultDetailModel1,
            campaignResultDetailModel2,
            campaignResultDetailModel3
        ];

        const expectedCampaignResultDetails: CampaignResultDetailModel[] = [
            campaignResultDetailModel2,
            campaignResultDetailModel3
        ];

        // when
        const actual = underTest.getCampaignResultDetailsExceptRewardType( campaignResultDetails, RewardTypeModule.CPC );

        // then
        expect( expectedCampaignResultDetails ).toEqual( actual );
    } );
} );
