import { Component } from '@angular/core';

import {
    PaymentsService,
    MomentService,
    DateRangePickerService,
    LocalizationService
} from '../../shared/services';
import { Payment, Month } from '../../shared/models';
import { ThousandsSeparatorPipe } from '../../shared/pipes';
import { env } from '../../../environments/environment';
import {
    PaymentStatus,
    monthlyReportDefaultFromMonthsBefore,
    datePipeMonthFormat,
    PaymentLocalizationNames,
    PaymentLocalizationParameterNames
} from '../../shared/constants'

@Component( {
    templateUrl: 'payments.component.html'
})

export class PaymentsComponent {

    payments: Payment[];
    minimumAmount: number = env.minimumAmount;
    paymentStatus = PaymentStatus;
    isProblemReported: boolean;
    isPaymentRequested: boolean;
    isPaymentConfirmed: boolean;
    hasReportedProblem: boolean;
    alertSwitch: boolean = true;
    reportedProblemMonth: string;
    datePipeMonthFormat: string = datePipeMonthFormat;
    checkOptions:  { [month: string]: boolean; } = {};
    errorMessage: string;
    isDownloadAllow: boolean = false;
    monthRangePicker: any;
    // Others
    isLoading: boolean;
    isFailed: boolean;
    fromMonth: string = "";
    toMonth: string = "";
    constructor(
        private paymentsService: PaymentsService,
        private thousandsSeparatorPipe: ThousandsSeparatorPipe,
        private momentService: MomentService,
        private localizationService: LocalizationService,
        private dateRangePickerService: DateRangePickerService ) {
    }
    
    ngOnInit() {
        this.initMonthRangePicker();
        this.searchPayments();
    }
    
    searchPayments() {
        this.isLoading = true;
        this.isFailed = false;
        this.alertSwitch = !this.alertSwitch;
        this.paymentsService.getPayments(this.fromMonth, this.toMonth).subscribe(
            (payments: Payment[]) => {
                this.payments = payments;
                this.setPaymentFlags(this.payments);
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        )
    }

    confirmPaymentsRequest( payment: Payment ) {
        let unpaidAmount = this.thousandsSeparatorPipe.transform( payment.unpaidAmount );
        let parametersLocalization: { [key: string]: string } = {};
        parametersLocalization[ PaymentLocalizationParameterNames.unpaidAmount ] = unpaidAmount;
        parametersLocalization[ PaymentLocalizationParameterNames.rewardApprovedMonth ] = payment.rewardApprovedMonth;

        this.localizationService.localizeWithParameters( PaymentLocalizationNames.paymentRequest, parametersLocalization ).subscribe(
            localizedContent => {
                let result = confirm( localizedContent );
                if ( result ) {
                    this.requestPayments( payment.rewardApprovedMonth );
                }
            }
        );
    }

    confirmPaymentConfirmationRequest( payment: Payment ) {
        let parametersLocalization: { [key: string]: string } = {};
        parametersLocalization[ PaymentLocalizationParameterNames.paymentMonth ] = payment.paymentMonth;

        this.localizationService.localizeWithParameters( PaymentLocalizationNames.confirmPayment, parametersLocalization ).subscribe(
            localizedContent => {
                let result = confirm( localizedContent );
                if ( result ) {
                    this.requestPaymentConfirmation( payment.paymentMonth );
                }
            }
        );
    }

    confirmProblemReport( payment: Payment ) {
        let parametersLocalization: { [key: string]: string } = {};
        parametersLocalization[ PaymentLocalizationParameterNames.rewardApprovedMonth ] = payment.rewardApprovedMonth;

        this.localizationService.localizeWithParameters( PaymentLocalizationNames.problemReport, parametersLocalization ).subscribe(
            localizedContent => {
                let result = confirm( localizedContent );
                if ( result ) {
                    this.reportProblem( payment.rewardApprovedMonth );
                }
            }
        );
    }
    
    private requestPayments( rewardMonth ) {
        this.isLoading = true;
        this.alertSwitch = !this.alertSwitch;
        this.resetMessages();

        let month = new Month( rewardMonth );
        this.paymentsService.requestPayments( month ).subscribe(
            success => {
                this.isPaymentRequested= true;
                this.searchPayments();
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }
    
    private requestPaymentConfirmation( paidMonth ) {
        this.isLoading = true;
        this.alertSwitch = !this.alertSwitch;
        this.resetMessages();
        
        let month = new Month( paidMonth );
        this.paymentsService.requestConfirm( month ).subscribe(
                success => {
                    this.isPaymentConfirmed = true;
                    this.searchPayments();
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
        );
    }
    
    private reportProblem( rewardMonth ) {
        this.isLoading = true;
        this.alertSwitch = !this.alertSwitch;
        this.resetMessages();
        
        let month = new Month( rewardMonth );
        this.paymentsService.requestReportProblem( month ).subscribe(
                success => {
                    this.isProblemReported = true;
                    this.searchPayments();
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
        );
    }
    
    private setPaymentFlags( payments: Payment[] ): void {
        this.hasReportedProblem = false;
        let hasLastUnpaid: boolean = false;
        let paidMonths: Array<string> = new Array<string>();

        for ( let i = payments.length - 1; i >= 0 && !this.hasReportedProblem ; i-- ) {
            
            switch ( payments[i].status ) {
                case PaymentStatus.unpaid:
                    if ( !hasLastUnpaid ) {
                        hasLastUnpaid = true;
                        payments[i].isLastUnpaid = true;
                    }
                    break;
                case PaymentStatus.paid:
                    if ( paidMonths.lastIndexOf( payments[i].paymentMonth ) < 0 ) {
                        payments[i].isLastPaid = true;
                        paidMonths.push( payments[i].paymentMonth );
                    }
                    break;
                case PaymentStatus.problemReported:
                    this.hasReportedProblem = true;
                    this.reportedProblemMonth = payments[i].rewardApprovedMonth;
                    break;
            }
        }
    }

    toggleCheckItem(targetMonth: string, event): void {
        this.isDownloadAllow = false;
        this.checkOptions[targetMonth] = event.target.checked;
        if(event.target.checked) {
            this.isDownloadAllow = true;
            return;
        }
        for (let payment of this.payments){
           if (this.checkOptions[payment.rewardApprovedMonth]){
               this.isDownloadAllow = true;
               return;
           }
        }
    }

    download(): void {
        this.isLoading = true;
        let targetMonths: string[] = [];
        this.alertSwitch = !this.alertSwitch;
        for (let payment of this.payments){
            if (this.checkOptions[payment.rewardApprovedMonth]){
                targetMonths.push(payment.rewardApprovedMonth);
            }
        }
        this.paymentsService.downloadInvoice(targetMonths.join("|")).subscribe(
            result => { this.errorMessage = ''; this.isLoading = false; },
            error => { this.errorMessage = 'Failed to download invoice'; this.isLoading = false; }
        );
    }

    private resetMessages() {
        this.isFailed = false;
        this.isProblemReported = false;
        this.isPaymentRequested= false;
        this.isPaymentConfirmed = false;
        this.errorMessage = "";
    }

    initMonthRangePicker() {
        this.fromMonth = this.momentService.getMonthMonthsBefore( monthlyReportDefaultFromMonthsBefore );
        this.toMonth = this.momentService.getMonthToday();
        this.monthRangePicker = this.dateRangePickerService.generateMonthRangePickerOptions( this.fromMonth, this.toMonth );
    }

    onMonthRangeSelected( momentRange: any ) {
        this.fromMonth = this.momentService.formatMonth( momentRange.start );
        this.toMonth = this.momentService.formatMonth( momentRange.end );
    }

}
