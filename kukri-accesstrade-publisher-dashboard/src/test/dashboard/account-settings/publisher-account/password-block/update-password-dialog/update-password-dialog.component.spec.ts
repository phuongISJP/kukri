import { AlertsService, LocalizationService, Password, PublisherAccountService, StringService } from '../../../../../../app';
import {
    UpdatePasswordDialogComponent
} from '../../../../../../app/dashboard/account-settings/publisher-account/password-block/update-password-dialog/update-password-dialog.component';
import { inject, TestBed } from '@angular/core/testing';
import { Observable } from 'rxjs';
import { ElementRef } from '@angular/core';
import { MatDialogRef } from '@angular/material';

class MockStringService {
    hashMd5( value: string ): string {
        return value;
    }
}

class MockPublisherAccountService {
    updatePassword( password: string ): Observable<boolean> {
        return Observable.of( true );
    }
}

class MockLocalizationService {
    localize( key: string ): string {
        return 'localize';
    }
}

class MockAlertsService {
    showSuccess( message: string ) {
    }
}

class MockMatDialogRef {
    close() {
    }
}

describe( 'UpdatePasswordDialogComponent Test', () => {
    let underTest: UpdatePasswordDialogComponent;
    const mockStringService = new MockStringService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockLocalizationService = new MockLocalizationService();
    const mockAlertsService = new MockAlertsService();
    const mockMatDialogRef = new MockMatDialogRef();

    beforeEach( async () => {
        await TestBed.configureTestingModule( {
            providers: [
                { provide: StringService, useValue: mockStringService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: AlertsService, useValue: mockAlertsService },
                { provide: MatDialogRef, useValue: mockMatDialogRef }
            ]
        } );
    } );

    beforeEach( inject( [StringService, PublisherAccountService, LocalizationService, AlertsService, MatDialogRef],
        (
            stringService: StringService,
            publisherAccountService: PublisherAccountService,
            localizationService: LocalizationService,
            alertsService: AlertsService,
            dialogRef: MatDialogRef<any>
        ) => {
            underTest = new UpdatePasswordDialogComponent( stringService, publisherAccountService, localizationService, alertsService, dialogRef );
            underTest.currentPasswordInput = new ElementRef( { type: 'password' } );
            underTest.newPasswordInput = new ElementRef( { type: 'password' } );
            underTest.newPasswordConfirmationInput = new ElementRef( { type: 'password' } );
            dialogRef = TestBed.get( MatDialogRef );
            dialogRef.componentInstance = underTest;
        } ) );

    it( 'Method update SHOULD update password when call success', () => {
        // given
        const isPasswordUpdated = true;
        underTest.isUpdated = false;
        underTest.isFailed = false;
        underTest.isLoading = false;
        underTest.currentPassword = 'currentPassword';
        underTest.newPassword = 'newPassword';
        const expectedSuccessMessage = 'Password is updated successfully.';
        const currentPassword = 'hashedCurrentPassword';
        const newPassword = 'hashedNewPassword';
        const password = new Password( currentPassword, newPassword );
        spyOn( mockStringService, 'hashMd5' ).and.returnValues( currentPassword, newPassword );
        spyOn( mockPublisherAccountService, 'updatePassword' ).and.returnValue( Observable.of( isPasswordUpdated ) );
        spyOn( mockAlertsService, 'showSuccess' ).and.stub();
        spyOn( mockLocalizationService, 'localize' ).and.returnValue( expectedSuccessMessage );
        spyOn( mockMatDialogRef, 'close' ).and.stub();

        // when
        underTest.update();

        // then
        expect( mockStringService.hashMd5 ).toHaveBeenCalledTimes( 2 );
        expect( mockStringService.hashMd5 ).toHaveBeenCalledWith( underTest.currentPassword );
        expect( mockStringService.hashMd5 ).toHaveBeenCalledWith( underTest.newPassword );
        expect( mockPublisherAccountService.updatePassword ).toHaveBeenCalledWith( password );
        expect( underTest.isUpdated ).toBe( isPasswordUpdated );
        expect( underTest.isFailed ).toBe( !isPasswordUpdated );
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockLocalizationService.localize ).toHaveBeenCalledWith( expectedSuccessMessage );
        expect( mockAlertsService.showSuccess ).toHaveBeenCalledWith( expectedSuccessMessage );
        expect( mockMatDialogRef.close ).toHaveBeenCalled();
    } );

    it( 'Method togglePasswordVisibility SHOULD toggle current password visibility', () => {
        // given
        underTest.isCurrentPasswordVisible = false;
        underTest.currentPasswordInput.nativeElement.type = 'password';

        // when
        underTest.togglePasswordVisibility( 'CURRENT_PASSWORD' );

        // then
        expect( underTest.isNewPasswordVisible ).toBe( false );
        expect( underTest.newPasswordInput.nativeElement.type ).toBe( 'password' );
    } );

    it( 'Method togglePasswordVisibility SHOULD toggle new password visibility', () => {
        // given
        underTest.isNewPasswordVisible = false;
        underTest.newPasswordInput.nativeElement.type = 'password';

        // when
        underTest.togglePasswordVisibility( 'NEW_PASSWORD' );

        // then
        expect( underTest.isNewPasswordVisible ).toBe( false );
        expect( underTest.newPasswordInput.nativeElement.type ).toBe( 'password' );
    } );

    it( 'Method togglePasswordVisibility SHOULD toggle new password confirmation visibility', () => {
        // given
        underTest.isNewPasswordConfirmationVisible = false;
        underTest.newPasswordConfirmationInput.nativeElement.type = 'password';

        // when
        underTest.togglePasswordVisibility( 'NEW_PASSWORD_CONFIRMATION' );

        // then
        expect( underTest.isNewPasswordConfirmationVisible ).toBe( false );
        expect( underTest.newPasswordConfirmationInput.nativeElement.type ).toBe( 'password' );
    } );

    it( 'Method handleCancelUpdate SHOULD close dialog WHEN called', () => {
        // given
        spyOn( mockMatDialogRef, 'close' ).and.callThrough();

        // when
        underTest.handleCancelUpdate();

        // then
        expect( mockMatDialogRef.close ).toHaveBeenCalled();
    } );
} );
