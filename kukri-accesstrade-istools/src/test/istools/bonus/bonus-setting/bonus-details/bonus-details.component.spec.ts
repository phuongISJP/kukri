import { inject, TestBed } from '@angular/core/testing';
import {
    AlertService,
    BonusDetailsComponent,
    BonusService,
    CreateBonusSettingRequest,
    PermissionService
} from '../../../../../app';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';

class MockBonusService {
    insertBonusSetting( payload: any ): Observable<any> {
        return new Observable();
    }

    calculateBonus( bonusSettingId: number ): Observable<any> {
        return new Observable();
    }
}

class MockRouter {
}

class MockAlertService {
    showSuccess( message: string ) {
    }

    showError( message: string ) {
    }
}

class MockMatDialogRef {
    close( data: any ) {
    }
}

class MockMatDialogData {
}

class MockPermissionService {
    hasPermission( permissionName: string ): Observable<any> {
        return of( null );
    }
}

const mockPayload = {
    bonusType: 'FIXED',
    campaignId: 342,
    siteIds: [
        100, 109
    ],
    fromDate: '2024-10-15T00:00:00+0000',
    toDate: '2024-10-15T23:59:59+0000',
    paymentBy: 'AT',
    bonusOn: 'PUBLISHER_REWARD_APPROVED',
    budgetCap: 341234,
    calculationType: 'FIXED',
    settings: [
        {
            greaterThanEqual: 1,
            lessThan: 2,
            publisherBonus: 1,
            atBonus: 1,
            merchantAgentBonus: 1,
            publisherAgentBonus: 1
        }
    ]
} as CreateBonusSettingRequest;

describe( 'BonusDetailsComponent Test', () => {
    let underTest: BonusDetailsComponent;
    const mockBonusService = new MockBonusService();
    const mockRouter = new MockRouter();
    const mockAlertService = new MockAlertService();
    const mockMatDialogRef = new MockMatDialogRef();
    const mockMatDialogData = new MockMatDialogData();
    const mockPermissionService = new MockPermissionService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: BonusService, useValue: mockBonusService },
                { provide: Router, useValue: mockRouter },
                { provide: AlertService, useValue: mockAlertService },
                { provide: MatDialogRef, useValue: mockMatDialogRef },
                { provide: MAT_DIALOG_DATA, useValue: mockMatDialogData },
                { provide: PermissionService, useValue: mockPermissionService }
            ]
        } );
    } );

    beforeEach( inject( [BonusService, Router, AlertService, MatDialogRef, MAT_DIALOG_DATA, PermissionService],
        ( bonusService: BonusService,
          router: Router,
          alertService: AlertService,
          dialogRef: MatDialogRef<BonusDetailsComponent>,
          data: any,
          permissionService: PermissionService
        ) => {
            underTest = new BonusDetailsComponent( bonusService, router, alertService, dialogRef, data, permissionService );
        } ) );

    it( 'Method ngOnInit SHOULD set settingDetails to data.settings', () => {
        // given
        const setting1 = {
            bonusSettingDetailsId: 1,
            greaterThanEqual: 1,
            lessThan: null,
            publisherBonus: 100,
            atBonus: 100,
            merchantAgentBonus: 100,
            publisherAgentBonus: 100,
        };
        const setting2 = {
            bonusSettingDetailsId: 2,
            greaterThanEqual: 2,
            lessThan: 3,
            publisherBonus: 200,
            atBonus: 200,
            merchantAgentBonus: 200,
            publisherAgentBonus: 200,
        };
        underTest.data.settings = [setting1, setting2];
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValues(of(true), of(true));


        // when
        underTest.ngOnInit();

        // then
        expect( underTest.settingDetails ).toEqual( [setting1, setting2] );
        expect( underTest.hasUpsertBonusPermission ).toBeTruthy();
        expect( underTest.hasDeleteBonusPermission ).toBeTruthy();
    } );

    it( 'Method closePopup SHOULD close the dialog with false', () => {
        // given
        mockMatDialogRef.close = jasmine.createSpy( 'close' );

        // when
        underTest.closePopup();

        // then
        expect( underTest.dialogRef.close ).toHaveBeenCalledWith( false );
    } );

    it( 'Method handleCalculate SHOULD show success message WHEN calculation is successful', () => {
        // given
        spyOn( mockBonusService, 'calculateBonus' ).and.returnValue( of( {} ) );
        spyOn( mockAlertService, 'showSuccess' ).and.stub();

        // when
        underTest.handleCalculate();

        // then
        expect( mockAlertService.showSuccess ).toHaveBeenCalledWith( 'Bonus calculation is in progress.' );
    } );

    it( 'Method handleCalculate SHOULD show error message WHEN calculation fails', () => {
        // given
        const mockError = { error: { errorMessage: 'Error message' } };
        spyOn( mockBonusService, 'calculateBonus' ).and.returnValue( throwError( mockError ) );
        spyOn( mockAlertService, 'showError' ).and.stub();

        // when
        underTest.handleCalculate();

        // then
        expect( mockAlertService.showError ).toHaveBeenCalledWith( 'Error message' );
    } );

    it( 'Method handleCopy SHOULD copy bonusSetting WHEN call successfully', () => {
        // given
        const payload = mockPayload;
        spyOn( mockBonusService, 'insertBonusSetting' ).withArgs( payload ).and.returnValue( of( 1 ) );
        spyOn( mockAlertService, 'showSuccess' ).and.stub();
        spyOn( underTest, 'prepareCreatePayload' ).and.returnValue( payload );
        mockMatDialogRef.close = jasmine.createSpy( 'close' );

        // when
        underTest.handleCopy();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.prepareCreatePayload ).toHaveBeenCalled();
        expect( mockBonusService.insertBonusSetting ).toHaveBeenCalledWith( payload );
    } );

    it( 'Method handleCopy SHOULD set isLoading to false and show error message WHEN insertBonusSetting fails', () => {
        // given
        const mockError = { error: { errorMessage: 'Error message' } };
        spyOn( mockBonusService, 'insertBonusSetting' ).and.returnValue( throwError( mockError ) );
        spyOn( mockAlertService, 'showError' ).and.stub();

        // when
        underTest.handleCopy();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockAlertService.showError ).toHaveBeenCalledWith( 'Error message' );
    } );
} );
