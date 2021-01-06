import { Component } from '@angular/core';

import {
    PaymentsService,
    MomentService,
    DateRangePickerService,
    LocalizationService,
    CountryService
} from '../../shared/services';
import { Payment, Month, MinimumPaymentDetails, Date } from '../../shared/models';
import { ThousandsSeparatorPipe } from '../../shared/pipes';
import {
    PaymentStatus,
    monthlyReportDefaultFromMonthsBefore,
    datePipeMonthFormat,
    datePipeDateFormat,
    PaymentLocalizationNames,
    PaymentLocalizationParameterNames
} from '../../shared/constants'
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component( {
    templateUrl: 'payments.component.html'
})

export class PaymentsComponent {

    payments: Payment[];
    paymentStatus = PaymentStatus;
    isProblemReported: boolean;
    isPaymentRequested: boolean;
    isPaymentConfirmed: boolean;
    hasReportedProblem: boolean;
    reportedProblemMonth: string;
    datePipeMonthFormat: string = datePipeMonthFormat;
    datePipeDateFormat: string = datePipeDateFormat;
    checkOptions:  { [date: string]: boolean; } = {};
    errorMessage: string;
    isDownloadAllow: boolean = false;
    monthRangePicker: any;
    minimumPaymentDetails: MinimumPaymentDetails = new MinimumPaymentDetails();
    // Others
    isLoading: boolean;
    isFailed: boolean;
    fromMonth: string = "";
    toMonth: string = "";
    invoiceNumber: string = "";
    constructor(
        private paymentsService: PaymentsService,
        private thousandsSeparatorPipe: ThousandsSeparatorPipe,
        private momentService: MomentService,
        private localizationService: LocalizationService,
        private dateRangePickerService: DateRangePickerService,
        private countryService: CountryService ) {
    }

    ngOnInit() {
        this.initMonthRangePicker();
        this.isLoading = true;
        forkJoin( [this.paymentsService.getPayments( this.fromMonth, this.toMonth, this.invoiceNumber ), this.countryService.getMinimumPaymentDetails()] )
            .subscribe( data => {
                this.payments = data[0];
                this.setPaymentFlags(this.payments);
                this.minimumPaymentDetails = data[1];
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    searchPayments() {
        this.isLoading = true;
        this.isFailed = false;
        this.paymentsService.getPayments(this.fromMonth, this.toMonth, this.invoiceNumber).subscribe(
            (payments: Payment[]) => {
                this.payments = payments;
                this.setPaymentFlags(this.payments);
                this.checkOptions = {};
                this.isDownloadAllow = false;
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
        parametersLocalization[ PaymentLocalizationParameterNames.paymentDate ] = payment.paymentDate;

        this.localizationService.localizeWithParameters( PaymentLocalizationNames.confirmPayment, parametersLocalization ).subscribe(
            localizedContent => {
                let result = confirm( localizedContent );
                if ( result ) {
                    this.requestPaymentConfirmation( payment.paymentDate );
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
    
    private requestPaymentConfirmation( paidDate ) {
        this.isLoading = true;
        this.resetMessages();
        
        let date = new Date( paidDate );
        this.paymentsService.requestConfirm( date ).subscribe(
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
                    if ( paidMonths.lastIndexOf( payments[i].paymentDate ) < 0 ) {
                        payments[i].isLastPaid = true;
                        paidMonths.push( payments[i].paymentDate );
                    }
                    break;
                case PaymentStatus.problemReported:
                    this.hasReportedProblem = true;
                    this.reportedProblemMonth = payments[i].rewardApprovedMonth;
                    break;
            }
        }
    }

    toggleCheckItem( targetDate: string, event: any ): void {
        this.isDownloadAllow = false;
        this.checkOptions[targetDate] = event.target.checked;
        if ( event.target.checked ) {
            this.isDownloadAllow = true;
            return;
        }
        for ( let payment of this.payments ) {
            if ( this.checkOptions[payment.paymentDate] ) {
                this.isDownloadAllow = true;
                return;
            }
        }
    }

    download(): void {
        this.isLoading = true;
        let targetDates: string[] = this.createTargetDates();
        this.paymentsService.downloadInvoice( targetDates ).subscribe(
            result => {
                this.errorMessage = '';
                this.isLoading = false;
            },
            error => {
                this.errorMessage = 'Failed to download invoice';
                this.isLoading = false;
            }
        );
    }

    createTargetDates(): string[] {
        let targetDates: string[] = [];
        for ( let payment of this.payments ) {
            if ( this.checkOptions[payment.paymentDate]
                && targetDates.indexOf( payment.paymentDate ) === -1 ) {
                targetDates.push( payment.paymentDate );
            }
        }
        return targetDates;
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
