import { Component, ViewChild } from '@angular/core';
import {
    AlertsService,
    CURRENT_PASSWORD,
    LocalizationService,
    NEW_PASSWORD,
    NEW_PASSWORD_CONFIRMATION,
    Password,
    PublisherAccountService,
    StringService
} from '../../../../../shared';
import { MatDialogRef } from "@angular/material/dialog";

@Component( {
    selector: 'app-update-password-dialog',
    templateUrl: 'update-password-dialog.component.html',
    styleUrls: ['update-password-dialog.component.scss']
} )

export class UpdatePasswordDialogComponent {
    @ViewChild( 'currentPasswordInput', { static: true } ) currentPasswordInput: any;
    @ViewChild( 'newPasswordInput', { static: true } ) newPasswordInput: any;
    @ViewChild( 'newPasswordConfirmationInput', { static: true } ) newPasswordConfirmationInput: any;
    currentPassword = '';
    newPassword = '';
    newPasswordConfirmation = '';

    isCurrentPasswordVisible = false;
    isNewPasswordVisible = false;
    isNewPasswordConfirmationVisible = false;

    isLoading = false;
    isFailed = false;
    isUpdated = false;

    protected readonly CURRENT_PASSWORD = CURRENT_PASSWORD;
    protected readonly NEW_PASSWORD = NEW_PASSWORD;
    protected readonly NEW_PASSWORD_CONFIRMATION = NEW_PASSWORD_CONFIRMATION;

    constructor(
        private stringService: StringService,
        private publisherAccountService: PublisherAccountService,
        private localizationService: LocalizationService,
        private alertsService: AlertsService,
        private dialogRef: MatDialogRef<UpdatePasswordDialogComponent>
    ) {
    }

    update() {
        this.isLoading = true;
        this.isFailed = false;
        this.isUpdated = false;
        const password: Password = new Password(
            this.stringService.hashMd5( this.currentPassword ),
            this.stringService.hashMd5( this.newPassword )
        );

        this.publisherAccountService.updatePassword( password ).subscribe(
            ( isPasswordUpdated: boolean ) => {
                this.isUpdated = isPasswordUpdated;
                this.isFailed = !isPasswordUpdated;
                if ( isPasswordUpdated ) {
                    this.alertsService.showSuccess( this.localizationService.localize( 'Password is updated successfully.' ) );
                    this.dialogRef.close(isPasswordUpdated);
                }
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
                this.alertsService.showError( this.localizationService.localize( 'Failed to update the password.' ) );
                this.dialogRef.close(false);
            }
        );
    }

    togglePasswordVisibility( type: string ) {
        switch ( type ) {
            case CURRENT_PASSWORD:
                this.isCurrentPasswordVisible = !this.isCurrentPasswordVisible;
                this.currentPasswordInput.nativeElement.type
                    = (this.currentPasswordInput.nativeElement.type === 'password') ? 'text' : 'password';
                break;
            case NEW_PASSWORD:
                this.isNewPasswordVisible = !this.isNewPasswordVisible;
                this.newPasswordInput.nativeElement.type
                    = (this.newPasswordInput.nativeElement.type === 'password') ? 'text' : 'password';
                break;
            case NEW_PASSWORD_CONFIRMATION:
                this.isNewPasswordConfirmationVisible = !this.isNewPasswordConfirmationVisible;
                this.newPasswordConfirmationInput.nativeElement.type
                    = (this.newPasswordConfirmationInput.nativeElement.type === 'password') ? 'text' : 'password';
                break;
        }
    }

    handleCancelUpdate() {
        this.dialogRef.close();
    }
}
