import { Component, Inject, OnInit } from "@angular/core";
import { UpdateAccountDetailsComponent } from "../update-account-details.component";
import { Router } from "@angular/router";
import {
    AlertsService,
    CorporateAccount,
    CountryService,
    DateRangePickerService,
    LocalizationService,
    MomentService,
    PublisherAccountService
} from '../../../../../shared';
import { Store } from '@ngrx/store';
import { AppState } from '../../../../../store/app.state';
import { loadAccountDetails } from '../../../../../store/actions/account.actions';
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import {
    selectIsLegacyPublisherIdentificationDataEnabled
} from "../../../../../store/selectors/country.selectors";

@Component( {
    selector: 'app-update-corporate-account',
    templateUrl: 'update-corporate-account.component.html',
    styleUrls: ['../update-account-details.component.scss']
} )
export class UpdateCorporateAccountComponent extends UpdateAccountDetailsComponent implements OnInit {
    constructor(
        protected router: Router,
        protected publisherAccountService: PublisherAccountService,
        protected countryService: CountryService,
        protected momentService: MomentService,
        protected dateRangePickerService: DateRangePickerService,
        protected localizationService: LocalizationService,
        protected alertService: AlertsService,
        protected store: Store<AppState>,
        @Inject( MAT_DIALOG_DATA ) public data: CorporateAccount,
        private dialogRef: MatDialogRef<UpdateCorporateAccountComponent>
    ) {
        super( router, publisherAccountService, countryService, momentService,
            dateRangePickerService, localizationService, alertService, store );
    }

    ngOnInit() {
        this.store.select( selectIsLegacyPublisherIdentificationDataEnabled ).subscribe( response => {
            this.isLegacyPublisherIdentificationDataEnabled = response;
        } );
    }

    handleCancelUpdate() {
        if ( this.corporateForm.form.dirty ) {
            this.preparePopupConfiguration();
        } else {
            this.dialogRef.close();
        }
    }

    corporateSubmit() {
        this.isFailed = false;
        this.isLoading = true;
        this.publisherAccountService.updateCorporate( this.createAccountFormData( this.data ) ).subscribe( {
            next: result => {
                this.showSuccessAlert();
                this.store.dispatch( loadAccountDetails() );
                this.dialogRef.close();
            },
            error: error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        } );
    }

    confirmCancel( $event: boolean ) {
        if ( $event ) {
            this.dialogRef.close();
        } else {
            this.isShowCancelConfirmationPopup = false;
        }
    }
}
