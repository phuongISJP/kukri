import { Component, Inject, OnInit } from '@angular/core';
import { UpdateAccountDetailsComponent } from '../update-account-details.component';
import { Router } from '@angular/router';
import {
    AlertsService,
    CountryService,
    DateRangePickerService,
    IndividualAccount,
    LocalizationService,
    MomentService,
    PublisherAccountService
} from '../../../../../shared';
import { Store } from '@ngrx/store';
import { AppState } from '../../../../../store/app.state';
import * as moment from 'moment';
import { loadAccountDetails } from '../../../../../store/actions/account.actions';
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import {
    selectIsLegacyPublisherIdentificationDataEnabled
} from "../../../../../store/selectors/country.selectors";

@Component( {
    selector: 'app-update-individual-account',
    templateUrl: 'update-individual-account.component.html',
    styleUrls: ['../update-account-details.component.scss']
} )
export class UpdateIndividualAccountComponent extends UpdateAccountDetailsComponent implements OnInit {
    constructor(
        protected router: Router,
        protected publisherAccountService: PublisherAccountService,
        protected countryService: CountryService,
        protected momentService: MomentService,
        protected dateRangePickerService: DateRangePickerService,
        protected localizationService: LocalizationService,
        protected alertService: AlertsService,
        protected store: Store<AppState>,
        @Inject( MAT_DIALOG_DATA ) public data: IndividualAccount,
        private dialogRef: MatDialogRef<UpdateIndividualAccountComponent>
    ) {
        super( router, publisherAccountService, countryService, momentService,
            dateRangePickerService, localizationService, alertService, store );
    }

    ngOnInit() {
        this.birthday = this.data.birthday;
        this.initDatePicker();
        if ( this.data.gender ) {
            this.selectedGenderType = this.genderTypes4Selector.find(
                gender => gender.name.toLowerCase() === this.data.gender.toLowerCase() );
        }
        this.store.select( selectIsLegacyPublisherIdentificationDataEnabled ).subscribe( response => {
            this.isLegacyPublisherIdentificationDataEnabled = response;
        } );
    }

    handleCancelUpdate() {
        if ( this.individualForm.form.dirty ) {
            this.preparePopupConfiguration();
        } else {
            this.dialogRef.close();
        }
    }

    individualSubmit() {
        this.isFailed = false;
        this.isLoading = true;
        this.data.gender = this.selectedGenderType.name.toUpperCase();
        this.data.birthday = moment( this.birthday ).format( 'YYYY-MM-DD' );
        this.publisherAccountService.updateIndividual( this.createAccountFormData( this.data ) ).subscribe( {
                next: ( result ) => {
                    this.showSuccessAlert();
                    this.isUploaded = true;
                    this.store.dispatch( loadAccountDetails() );
                    this.dialogRef.close();
                },
                error: ( error ) => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            }
        );
    }

    confirmCancel( $event: boolean ) {
        if ( $event ) {
            this.dialogRef.close();
        } else {
            this.isShowCancelConfirmationPopup = false;
        }
    }

    private initDatePicker() {
        if ( this.birthday == null ) {
            this.birthday = this.momentService.getDateToday();
        }
        this.datePicker = this.dateRangePickerService.generateDateSinglePickerOptions( this.birthday );
    }
}
