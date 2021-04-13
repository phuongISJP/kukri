import { Component } from '@angular/core';

import {
    PaymentsService,
    MomentService,
    DateRangePickerService,
    CountryService
} from '../../shared/services';
import { Payment, MinimumPaymentDetails } from '../../shared/models';
import {
    PaymentStatus,
    monthlyReportDefaultFromMonthsBefore,
    datePipeMonthFormat,
    datePipeDateFormat,
} from '../../shared/constants'
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component( {
    templateUrl: 'payments.component.html'
})

export class PaymentsComponent {

    payments: Payment[];
    paymentStatus = PaymentStatus;
    hasReportedProblem: boolean;
    reportedProblemMonth: string;
    datePipeMonthFormat: string = datePipeMonthFormat;
    datePipeDateFormat: string = datePipeDateFormat;
    checkOptions:  { [invoiceNumber: string]: boolean; } = {};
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
        private momentService: MomentService,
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

    toggleCheckItem( invoiceNumber: string, event: any ): void {
        this.isDownloadAllow = false;
        this.checkOptions[invoiceNumber] = event.target.checked;
        if ( event.target.checked ) {
            this.isDownloadAllow = true;
            return;
        }
        for ( let payment of this.payments ) {
            if ( this.checkOptions[payment.invoiceNumber] ) {
                this.isDownloadAllow = true;
                return;
            }
        }
    }

    download(): void {
        this.isLoading = true;
        let targetInvoiceNumbers: string[] = this.createTargetInvoiceNumbers();
        this.paymentsService.downloadInvoice( targetInvoiceNumbers ).subscribe(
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

    createTargetInvoiceNumbers(): string[] {
        let targetInvoiceNumbers: string[] = [];
        for ( let payment of this.payments ) {
            const invoiceNumber = payment.invoiceNumber;
            if ( this.checkOptions[invoiceNumber]
                && targetInvoiceNumbers.indexOf( invoiceNumber ) === -1 ) {
                targetInvoiceNumbers.push( invoiceNumber );
            }
        }
        return targetInvoiceNumbers;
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
