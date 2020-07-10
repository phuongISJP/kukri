import { Component } from '@angular/core';
import * as moment from 'moment';
import {
    CampaignService,
    CountryService,
    LocalizationService,
    PaymentMassUpdateService,
    MomentService,
    MonthlyClosureService,
    PermissionService,
    StaffAccountService,
    DateRangePickerService
} from '../../../shared/services';
import {
    paymentLocalizationMessages,
    paymentMassUpdateConfirmParamNames,
    paymentUpdateMessages
} from '../../../shared/constants';
import {
    PaymentMassUpdateConditions
} from '../../../shared/models';
import { BaseUpdateComponent } from '../base-update.component';
import { Observable } from "rxjs";

@Component( {
    templateUrl: './payment-mass-update.component.html'
} )

export class PaymentMassUpdateComponent extends BaseUpdateComponent {

    readonly paymentDateFormat: string = 'MMM dd, yyyy';
    readonly previousPaymentDateAvailable: number = 30;
    readonly nextPaymentDateAvailable: number = -7;
    readonly paymentStatus: string = 'Paid';
    conditions = new PaymentMassUpdateConditions();
    datePicker: any;

    staffEmailUrl = paymentUpdateMessages.updateStaffEmailUrl;
    localizationUpdateEmailMessage = paymentLocalizationMessages.paymentUpdateEmailMessage;
    localizationUpdateFailMessage = paymentLocalizationMessages.updateFailMessage;
    updateFailMessage = paymentUpdateMessages.updateFailMessage;

        constructor( protected campaignService: CampaignService,
        protected countryService: CountryService,
        protected momentService: MomentService,
        protected monthlyClosureService: MonthlyClosureService,
        protected permissionService: PermissionService,
        protected staffAccountService: StaffAccountService,
        private paymentMassUpdateService: PaymentMassUpdateService,
        protected localizationService: LocalizationService,
        protected dateRangePickerService: DateRangePickerService
    ) { super( campaignService, countryService, momentService, monthlyClosureService, permissionService, localizationService, staffAccountService ); }

    ngOnInit(): void {
        if ( this.isCountrySelectionEnabled ) {
            this.init();
        }
        this.setDateRangePicker();
    }

    confirmUpdateProcess( isConfirmed: boolean ) {
        this.confirmUpdateProcessBase(
            isConfirmed,
            this.paymentMassUpdateService.updatePayment( this.conditions ),
            () => this.setSuccessPopupConfiguration( paymentUpdateMessages.updateSuccessMessage )
        );
    }

    closeEmailCheckPopup() {
        this.isShowEmailCheckPopup = false;
    }

    closeFailPopup() {
        this.isShowFailPopup = false;
    }

    closeSuccessPopup() {
        this.conditions.ids = '';
        this.isShowSuccessPopup = false;
    }

    convertToLongDateFormat( date: string ): string {
        return this.momentService.formatDate( moment( date, moment.defaultFormat ), this.momentService.longDateFormat );
    }

    update() {
        this.conditions.countryCode = this.selectedCountryCode;
        this.conditions.selectedPaidDate = this.today;
        this.updateBase(() => this.setConfirmPopupConfiguration( this.createUpdateConfirmMessage() ) );
    }

    setDateRangePicker(){
        this.today = this.momentService.getDateToday();
        this.datePicker = this.dateRangePickerService.generateDateSinglePickerOptions( this.today );
        this.datePicker.options.minDate = this.momentService.getDateDaysBefore( this.previousPaymentDateAvailable );
        this.datePicker.options.maxDate = this.momentService.getDateDaysBefore( this.nextPaymentDateAvailable );
    }      

    onDateSelected( momentRange: any ): void {
        this.today = this.momentService.formatDate( momentRange.end );
    }
    
    createUpdateConfirmMessage(): Observable<String> {
        const message: { [key: string]: number | string } = {};
        message[paymentMassUpdateConfirmParamNames.paidDate] = this.convertToLongDateFormat( this.conditions.selectedPaidDate );
        message[paymentMassUpdateConfirmParamNames.invoiceNumbers] = this.conditions.ids.split( "\n" ).length;
        message[paymentMassUpdateConfirmParamNames.email] = this.email;
        message[paymentMassUpdateConfirmParamNames.paymentStatus] = this.paymentStatus;
        return this.localizationService.localizeWithParameters(  paymentLocalizationMessages.paymentUpdateConfirmMessage, message )
    }
}
