import { inject, TestBed } from "@angular/core/testing";
import { ActivatedRoute, Router } from "@angular/router";
import { Observable, of, throwError } from "rxjs/index";
import {
    CampaignResultDetailModel,
    CampaignService,
    CountryService,
    PermissionService,
    ReferralActionElementName,
    ReferralActionModel,
    ReferralCampaignSettingModel
} from "../../../../../app/shared/";
import { EditComponent } from "../../../../../app/istools/referral/campaign-setting/edit/edit.component";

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

    upsertCampaignReferralSetting() {

    }
}

class MockRouter {
}

describe( 'Edit Component test', () => {
    let underTest: EditComponent;
    const mockCountryService = new MockCountryService();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockPermissionService = new MockPermissionService();
    const mockRouter = new MockRouter();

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
            underTest = new EditComponent( countryService, campaignService, permissionService, router, route );
            underTest.referralCampaignSetting = new ReferralCampaignSettingModel();
        } ) );

    it( 'Method submit SHOULD call correct method and set correct parameters WHEN upsertCampaignReferralSetting successfully', () => {
        // given
        const expectedActions: any = [{ 'data': 'value' }];
        spyOn( underTest, 'getChangedRefereeActions' ).and.returnValue( expectedActions );
        spyOn( underTest, 'redirectToDetailPage' ).and.stub();
        spyOn( underTest, 'setErrorLogMessage' ).and.stub();
        spyOn( mockCampaignService, 'upsertCampaignReferralSetting' ).and.returnValue( of( true ) );

        // when
        underTest.submit();

        // then
        expect( expectedActions ).toEqual( underTest.referralCampaignSetting.refereeActions );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.redirectToDetailPage ).toHaveBeenCalled();
        expect( underTest.setErrorLogMessage ).not.toHaveBeenCalled();
    } );

    it( 'Method submit SHOULD call correct method and set correct parameters WHEN upsertCampaignReferralSetting throws exception', () => {
        // given
        const expectedActions: any = [{ 'data': 'value' }];
        spyOn( underTest, 'getChangedRefereeActions' ).and.returnValue( expectedActions );
        spyOn( underTest, 'redirectToDetailPage' ).and.stub();
        spyOn( underTest, 'setErrorLogMessage' ).and.stub();
        spyOn( mockCampaignService, 'upsertCampaignReferralSetting' ).and.returnValue( throwError( "error" ) );

        // when
        underTest.submit();

        // then
        expect( expectedActions ).toEqual( underTest.referralCampaignSetting.refereeActions );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.redirectToDetailPage ).not.toHaveBeenCalled();
        expect( underTest.setErrorLogMessage ).toHaveBeenCalled();
    } );

    it( 'Method onResultIdChanged SHOULD set correct result id when called', () => {
        // given
        let referralActions: ReferralActionModel[] =
            [{
                "id": "1597218123073",
                "action": "APPROVED_CONVERSIONS",
                "start": 1,
                "goal": 0,
                "referrerResultId": 0,
                "refereeResultId": 0,
                "isActivated": false
            }, {
                "id": "1597218123074",
                "action": "APPROVED_CONVERSIONS",
                "start": 0,
                "goal": null,
                "referrerResultId": 0,
                "refereeResultId": 0,
                "isActivated": false
            }, {
                "id": "1597218123075",
                "action": "APPROVED_PUBLISHER_REWARD",
                "start": 0,
                "goal": 0,
                "referrerResultId": 0,
                "refereeResultId": 0,
                "isActivated": true
            }, {
                "id": "1597218123076",
                "action": "APPROVED_PUBLISHER_REWARD",
                "start": 0,
                "goal": 0,
                "referrerResultId": 0,
                "refereeResultId": 1,
                "isActivated": false
            }, {
                "id": "1597218123077",
                "action": "APPROVED_PUBLISHER_REWARD",
                "start": 0,
                "goal": 0,
                "referrerResultId": 1,
                "refereeResultId": 0,
                "isActivated": false
            }, {
                "id": "1597218123079",
                "action": "APPROVED_PUBLISHER_REWARD",
                "start": 0,
                "goal": 0,
                "referrerResultId": 0,
                "refereeResultId": 1,
                "isActivated": false
            }];
        spyOn( underTest, 'getAllSplittedRefereeActions' ).and.returnValue( referralActions );
        const id: string = '1597218123074';
        const expectedResultId = 5;
        const even: CampaignResultDetailModel = new CampaignResultDetailModel( 'CPC', expectedResultId, 'Type' );
        const referralActionName: string = ReferralActionElementName.referrerResultId;

        // when
        underTest.onResultIdChanged( even, id, referralActionName );

        // then
        expect( id ).toEqual( referralActions[1].id );
        expect( expectedResultId ).toEqual( referralActions[1][referralActionName] )
    } );

    it( 'Method getSelectedResultId SHOULD return correct result Id WHEN campaignResultDetails contains input Id ', () => {
        // given
        underTest.campaignResultDetails = [
            {
                "name": "name1",
                "id": 1,
                "rewardType": "rewardType"
            },
            {
                "name": "name2",
                "id": 2,
                "rewardType": "rewardType"
            },
            {
                "name": "name3",
                "id": 3,
                "rewardType": "rewardType"
            }
        ];
        const id: number = 2;
        const expected: CampaignResultDetailModel = {
            "name": "name2",
            "id": 2,
            "rewardType": "rewardType"
        };

        // when
        const actual: CampaignResultDetailModel = underTest.getSelectedResultId( id );

        // then
        expect( expected ).toEqual( actual );
    } );

    it( 'Method getSelectedResultId SHOULD return null WHEN campaignResultDetails does not contain input Id', () => {
        // given
        underTest.campaignResultDetails = [
            {
                "name": "name1",
                "id": 1,
                "rewardType": "rewardType"
            },
            {
                "name": "name2",
                "id": 2,
                "rewardType": "rewardType"
            },
            {
                "name": "name3",
                "id": 3,
                "rewardType": "rewardType"
            }
        ];
        const id: number = 0;

        // when
        const actual: CampaignResultDetailModel = underTest.getSelectedResultId( id );

        // then
        expect( actual ).toBeNull();
    } );

    it( 'Method getSelectedResultId SHOULD return null WHEN input Id is null', () => {
        // given
        underTest.campaignResultDetails = [
            {
                "name": "name1",
                "id": 1,
                "rewardType": "rewardType"
            },
            {
                "name": "name2",
                "id": 2,
                "rewardType": "rewardType"
            },
            {
                "name": "name3",
                "id": 3,
                "rewardType": "rewardType"
            }
        ];
        const id: any = null;

        // when
        const actual: CampaignResultDetailModel = underTest.getSelectedResultId( id );

        // then
        expect( actual ).toBeNull();
    } );

    it( 'Method getSelectedResultId SHOULD return null WHEN input Id is undefined', () => {
        // given
        underTest.campaignResultDetails = [
            {
                "name": "name1",
                "id": 1,
                "rewardType": "rewardType"
            },
            {
                "name": "name2",
                "id": 2,
                "rewardType": "rewardType"
            },
            {
                "name": "name3",
                "id": 3,
                "rewardType": "rewardType"
            }
        ];
        const id: any = undefined;

        // when
        const actual: CampaignResultDetailModel = underTest.getSelectedResultId( id );

        // then
        expect( actual ).toBeNull();
    } );

    it( 'Method getChangedRefereeActions SHOULD return correct data WHEN called', () => {
        // given
        let expected: ReferralActionModel[] =
            [{
                "id": "1597218123073",
                "action": "APPROVED_CONVERSIONS",
                "start": 1,
                "goal": 0,
                "referrerResultId": 0,
                "refereeResultId": 0,
                "isActivated": false
            }, {
                "id": "1597218123074",
                "action": "APPROVED_CONVERSIONS",
                "start": 0,
                "goal": null,
                "referrerResultId": 0,
                "refereeResultId": 0,
                "isActivated": false
            }, {
                "id": "1597218123075",
                "action": "APPROVED_PUBLISHER_REWARD",
                "start": 0,
                "goal": 0,
                "referrerResultId": 0,
                "refereeResultId": 0,
                "isActivated": true
            }, {
                "id": "1597218123076",
                "action": "APPROVED_PUBLISHER_REWARD",
                "start": 0,
                "goal": 0,
                "referrerResultId": 0,
                "refereeResultId": 1,
                "isActivated": false
            }, {
                "id": "1597218123077",
                "action": "APPROVED_PUBLISHER_REWARD",
                "start": 0,
                "goal": 0,
                "referrerResultId": 1,
                "refereeResultId": 0,
                "isActivated": false
            }, {
                "id": "1597218123079",
                "action": "APPROVED_PUBLISHER_REWARD",
                "start": 0,
                "goal": 0,
                "referrerResultId": 0,
                "refereeResultId": 1,
                "isActivated": false
            }];

        let unchangedElements: ReferralActionModel[] =
            [{
                "id": "1597218123081",
                "action": "APPROVED_PUBLISHER_REWARD",
                "start": 0,
                "goal": 0,
                "referrerResultId": 0,
                "refereeResultId": 0,
                "isActivated": false
            }, {
                "id": "1597218123081",
                "action": "APPROVED_PUBLISHER_REWARD",
                "start": 0,
                "goal": 0,
                "referrerResultId": -1,
                "refereeResultId": 0,
                "isActivated": false
            }, {
                "id": "1597218123081",
                "action": "APPROVED_PUBLISHER_REWARD",
                "start": 0,
                "goal": 0,
                "referrerResultId": 0,
                "refereeResultId": -1,
                "isActivated": false
            }];

        let data: ReferralActionModel[] = expected.concat( unchangedElements );
        spyOn( underTest, 'getAllSplittedRefereeActions' ).and.returnValue( data );

        // when
        const actual = underTest.getChangedRefereeActions();

        // then
        expect( expected ).toEqual( actual );
    } );

    it( 'Method isValidStart SHOULD return true WHEN target is null', () => {
        // given
        const target = null;
        spyOn( underTest, 'validateTargetNumber' ).and.returnValue( true );

        // when
        const actual: boolean = underTest.isValidStart( target );

        // then
        expect( actual ).toBeTruthy();
        expect( underTest.validateTargetNumber ).not.toHaveBeenCalled();
    } );

    it( 'Method isValidStart SHOULD return true WHEN target is not null and validateTargetNumber returns true', () => {
        // given
        const target: number = 123;
        spyOn( underTest, 'validateTargetNumber' ).and.returnValue( true );

        // when
        const actual: boolean = underTest.isValidStart( target );

        // then
        expect( actual ).toBeTruthy();
        expect( underTest.validateTargetNumber ).toHaveBeenCalledWith( target, underTest.minValueAllowed, underTest.maxValueForStart );
    } );

    it( 'Method isValidGoal SHOULD return true WHEN target is null', () => {
        // given
        const target = null;
        spyOn( underTest, 'validateTargetNumber' ).and.returnValue( true );

        // when
        const actual: boolean = underTest.isValidGoal( target );

        // then
        expect( actual ).toBeTruthy();
        expect( underTest.validateTargetNumber ).not.toHaveBeenCalled();
    } );

    it( 'Method isValidGoal SHOULD return true WHEN target is not null and validateTargetNumber returns true', () => {
        // given
        const target: number = 123;
        spyOn( underTest, 'validateTargetNumber' ).and.returnValue( true );

        // when
        const actual: boolean = underTest.isValidGoal( target );

        // then
        expect( actual ).toBeTruthy();
        expect( underTest.validateTargetNumber ).toHaveBeenCalledWith( target, underTest.minValueAllowed, underTest.maxValueForGoal );
    } );

    it( 'Method validateTargetNumber SHOULD return false WHEN target is not a number', () => {
        // given
        const target: any = 'abc123';
        const min: number = 1;
        const max: number = 10;

        // when
        const actual: boolean = underTest.validateTargetNumber( target, min, max );

        // then
        expect( actual ).toBeFalsy();
    } );

    it( 'Method validateTargetNumber SHOULD return true WHEN target is a number and target value is between min and max', () => {
        // given
        const target: any = 2;
        const min: number = 1;
        const max: number = 10;

        // when
        const actual: boolean = underTest.validateTargetNumber( target, min, max );

        // then
        expect( actual ).toBeTruthy();
    } );

    it( 'Method validateTargetNumber SHOULD return false WHEN target is a number and target value is smaller min ', () => {
        // given
        const target: any = 0;
        const min: number = 1;
        const max: number = 10;

        // when
        const actual: boolean = underTest.validateTargetNumber( target, min, max );

        // then
        expect( actual ).toBeFalsy();
    } );

    it( 'Method validateTargetNumber SHOULD return false WHEN target is a number and target value is bigger max', () => {
        // given
        const target: any = 11;
        const min: number = 1;
        const max: number = 10;

        // when
        const actual: boolean = underTest.validateTargetNumber( target, min, max );

        // then
        expect( actual ).toBeFalsy();
    } );

    afterEach(() => {
        TestBed.resetTestingModule();
    });
} );
