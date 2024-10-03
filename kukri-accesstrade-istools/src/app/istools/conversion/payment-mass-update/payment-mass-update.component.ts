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
    conversionPermissions,
    paymentLocalizationMessages,
    paymentMassUpdateConfirmParamNames,
    paymentUpdateMessages,
    Permissions
} from '../../../shared/constants';
import {
    PaymentMassUpdateConditions
} from '../../../shared/models';
import { BaseUpdateComponent } from '../base-update.component';
import { Observable, forkJoin } from "rxjs";

@Component( {
    templateUrl: './payment-mass-update.component.html'
} )

export class PaymentMassUpdateComponent extends BaseUpdateComponent {

    readonly previousPaymentDateAvailable: number = 365;
    readonly nextPaymentDateAvailable: number = -7;
    readonly paymentStatus: string = 'Paid';
    conditions = new PaymentMassUpdateConditions();
    dateRangePicker: any;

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
    ) { super( campaignService, countryService, momentService, monthlyClosureService, permissionService, localizationService, staffAccountService, dateRangePickerService ); }

    ngOnInit(): void {
        this.hasAccess(Permissions.paymentMassUpdatePermission, conversionPermissions.noPermissions);
        this.initCountryCode();
        this.setDateRangePicker();
    }

    initCountryCode(): void {
        this.isLoading = true;
        const countriesIndex: number = 0;
        const countryCodeIndex: number = 1;
        forkJoin( [this.countryService.getActiveCountries(), this.countryService.getStaffCountryCode()] )
            .subscribe(
                ( responseData: any[] ) => {
                    this.countries = responseData[countriesIndex];
                    this.selectedCountryCode = responseData[countryCodeIndex];
                    this.isLoading = false;
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            )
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

    update() {
        this.conditions.countryCode = this.selectedCountryCode;
        this.conditions.selectedPaidDate = this.today;
        this.updateBase(() => this.setConfirmPopupConfiguration( this.createUpdateConfirmMessage() ) );
    }

    setDateRangePicker() {
        this.today = this.momentService.getDateToday();
        this.dateRangePicker = this.dateRangePickerService.generateDateSinglePickerOptions(
            this.today,
            this.previousPaymentDateAvailable,
            this.nextPaymentDateAvailable,
            this.momentService.longDateFormat
        );
    }      

    onDateSelected( momentRange: any ): void {
        this.today = this.momentService.formatDate( momentRange.end );
    }
    
    createUpdateConfirmMessage(): Observable<string> {
        const message: { [key: string]: number | string } = {};
        message[paymentMassUpdateConfirmParamNames.paidDate] = this.convertToLongDateFormat( this.conditions.selectedPaidDate );
        message[paymentMassUpdateConfirmParamNames.invoiceNumbers] = this.conditions.ids.split( "\n" ).length;
        message[paymentMassUpdateConfirmParamNames.email] = this.email;
        message[paymentMassUpdateConfirmParamNames.paymentStatus] = this.paymentStatus;
        return this.localizationService.localizeWithParameters(  paymentLocalizationMessages.paymentUpdateConfirmMessage, message )
    }
}
