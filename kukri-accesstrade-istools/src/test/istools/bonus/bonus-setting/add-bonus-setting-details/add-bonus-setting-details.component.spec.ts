import { inject, TestBed } from '@angular/core/testing';
import {
    AddBonusSettingDetailsComponent,
    AlertService,
    BonusService,
    SharedFunctions
} from '../../../../../app';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Observable } from 'rxjs';

class MockBonusService {
    updateBonusSettingDetails( payload: any ) {
        return new Observable();
    }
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

class MockSharedFunctions {
    sortingBonusSettings( settings ) {
        return [];
    }
}

describe( 'AddBonusSettingDetailsComponent Test', () => {
    let underTest: AddBonusSettingDetailsComponent;
    const mockBonusService = new MockBonusService();
    const mockAlertService = new MockAlertService();
    const mockMatDialogRef = new MockMatDialogRef();
    const mockMatDialogData = new MockMatDialogData();
    const mockSharedFunctions = new MockSharedFunctions();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: BonusService, useValue: mockBonusService },
                { provide: AlertService, useValue: mockAlertService },
                { provide: MatDialogRef, useValue: mockMatDialogRef },
                { provide: MAT_DIALOG_DATA, useValue: mockMatDialogData },
                { provide: SharedFunctions, useValue: mockSharedFunctions }
            ]
        } );
    } );

    beforeEach( inject( [MatDialogRef, BonusService, AlertService, MAT_DIALOG_DATA, SharedFunctions],
        (
            dialogRef: MatDialogRef<AddBonusSettingDetailsComponent>,
            bonusService: BonusService,
            alertService: AlertService,
            data: any,
            fn: SharedFunctions
        ) => {
            underTest = new AddBonusSettingDetailsComponent( dialogRef, bonusService, alertService, data, fn );
        } ) );

    it( 'Method ngOnInit SHOULD initialize settings WHEN component initialization', () => {
        // given
        const value1 = {
            bonusSettingDetailsId: 1,
            greaterThanEqual: 1,
            lessThan: 2,
            publisherBonus: 3,
            atBonus: 4,
            merchantAgentBonus: 5,
            publisherAgentBonus: 6
        };
        const value2 = {
            bonusSettingDetailsId: 2,
            greaterThanEqual: 7,
            lessThan: 8,
            publisherBonus: 9,
            atBonus: 10,
            merchantAgentBonus: 11,
            publisherAgentBonus: 12
        };
        underTest.data.settings = [value1, value2];

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.settings ).toEqual( [value1, value2] );
    } );

    it( 'Method closePopup SHOULD close the dialog with false WHEN called', () => {
        // given
        mockMatDialogRef.close = jasmine.createSpy( 'close' );

        // when
        underTest.closePopup();

        // then
        expect( underTest.dialogRef.close ).toHaveBeenCalledWith( false );
    } );

    it( 'Method getSettingConfig SHOULD update settings WHEN called', () => {
        // given
        const value1 = {
            bonusSettingDetailsId: 1,
            greaterThanEqual: 1,
            lessThan: 2,
            publisherBonus: 3,
            atBonus: 4,
            merchantAgentBonus: 5,
            publisherAgentBonus: 6
        };
        const value2 = {
            bonusSettingDetailsId: 7,
            greaterThanEqual: 7,
            lessThan: 8,
            publisherBonus: 9,
            atBonus: 10,
            merchantAgentBonus: 11,
            publisherAgentBonus: 12
        };
        const newSettings = [value1, value2];

        // when
        underTest.getSettingConfig( newSettings );

        // then
        expect( underTest.settings ).toEqual( newSettings );
    } );

    it( 'Method handleSave SHOULD call updateBonusSettingDetails and handle success WHEN called', () => {
        // given
        spyOn( mockBonusService, 'updateBonusSettingDetails' ).and.returnValue( {
            subscribe: ( callbacks: any ) => callbacks.next()
        } );
        spyOn( mockAlertService, 'showSuccess' );
        mockMatDialogRef.close = jasmine.createSpy( 'close' );

        // when
        underTest.handleSave();

        // then
        expect( mockBonusService.updateBonusSettingDetails ).toHaveBeenCalled();
        expect( mockAlertService.showSuccess ).toHaveBeenCalledWith( 'Bonus Setting Details Updated Successfully' );
        expect( underTest.dialogRef.close ).toHaveBeenCalled();
    } );

    it( 'Method handleSave SHOULD call updateBonusSettingDetails and handle error WHEN called', () => {
        // given
        const errorMessage = 'Error occurred';
        spyOn( mockBonusService, 'updateBonusSettingDetails' ).and.returnValue( {
            subscribe: ( callbacks: any ) => callbacks.error( { error: { errorMessage } } )
        } );
        spyOn( mockAlertService, 'showError' ).and.stub();

        // when
        underTest.handleSave();

        // then
        expect( mockBonusService.updateBonusSettingDetails ).toHaveBeenCalled();
        expect( mockAlertService.showError ).toHaveBeenCalledWith( errorMessage );
    } );
} );
