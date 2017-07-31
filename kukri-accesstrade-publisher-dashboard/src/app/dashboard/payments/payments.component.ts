import { Component } from '@angular/core';

import {
    PaymentsService,
    MomentService,
    DateRangePickerService,
} from '../../shared/services';
import { Payment, Month, MonthlyReportConditions, Item } from '../../shared/models';
import { ThousandsSeparatorPipe } from '../../shared/pipes';
import { env } from '../../../environments/environment';
import {
    PaymentStatus,
    monthlyReportDefaultFromMonthsBefore,
    localStorageName,
    datePipeMonthFormat
} from '../../shared/constants'
import { TranslateService } from 'ng2-translate';

@Component( {
    templateUrl: 'payments.component.html'
})

export class PaymentsComponent {
    conditions: any;

    payments: Payment[];
    minimumAmount: number = env.minimumAmount;
    paymentStatus = PaymentStatus;
    isProblemReported: boolean;
    isPaymentRequested: boolean;
    isPaymentConfirmed: boolean;
    hasReportedProblem: boolean;
    reportedProblemMonth: string;
    datePipeMonthFormat: string = datePipeMonthFormat;
    checkOptions:  { [month: string]: boolean; } = {};
    errorMessage: string;
    isDownloadAllow: boolean = false;
    selectedCampaign: Item;
    selectedCreative: Item;
    monthRangePicker: any;
    // Others
    isLoading: boolean;
    isFailed: boolean;

    constructor( 
        private paymentsService: PaymentsService,
        private thousandsSeparatorPipe: ThousandsSeparatorPipe,
        private translate: TranslateService,
        private momentService: MomentService,
        private dateRangePickerService: DateRangePickerService ) {
    }
    
    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.paymentReport );
        this.initMonthRangePicker( this.conditions.fromMonth, this.conditions.toMonth );
        this.searchPayments();
    }
    
    initConditions() {
        let fromDate: string = this.momentService.getMonthMonthsBefore( monthlyReportDefaultFromMonthsBefore );
        let toDate: string = this.momentService.getMonthToday();
        this.conditions = new MonthlyReportConditions( fromDate, toDate );
    }
    
    searchPayments() {
        this.isLoading = true;
        this.isFailed = false;
        this.saveConditions( localStorageName.paymentReport );
        this.paymentsService.getPayments(this.conditions.fromMonth, this.conditions.toMonth).subscribe(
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
    
    confirmPaymentsRequest(payment: Payment) {
        let unpaidAmount = this.thousandsSeparatorPipe.transform(payment.unpaidAmount);
        let result = confirm(`Are you sure you'd like to request a payout of ${unpaidAmount} for ${payment.rewardApprovedMonth}?`);
        if (result) {
            this.requestPayments( payment.rewardApprovedMonth );
        }
    }
    
    confirmPaymentConfirmationRequest(payment: Payment) {
        let result = confirm(`Are you sure you'd like to confirm the payment for ${payment.paymentMonth}?`);
        if (result) {
            this.requestPaymentConfirmation( payment.paymentMonth );
        }
    }
    
    confirmProblemReport(payment: Payment) {
        let result = confirm(`Are you sure you'd like to report a problem for the payment of ${payment.rewardApprovedMonth}?`);
        if (result) {
            this.reportProblem( payment.rewardApprovedMonth );
        }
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
    
    private requestPaymentConfirmation( paidMonth ) {
        this.isLoading = true;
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

    saveConditions( localStorageName: string ) {
        localStorage.setItem( localStorageName, JSON.stringify( this.conditions ) );
    }

    loadConditions( localStorageName: string ) {
        let conditions: any = JSON.parse( localStorage.getItem( localStorageName ) );
        if ( !conditions ) {
            return;
        }

        this.conditions = conditions;

        if ( this.conditions.selectedCampaignId && Number( this.conditions.selectedCampaignId ) != 0 ) {
            this.selectedCampaign = new Item( this.conditions.selectedCampaignName, this.conditions.selectedCampaignId );
        }

        if ( this.conditions.selectedCreativeId && Number( this.conditions.selectedCreativeId ) != 0 ) {
            this.selectedCreative = new Item( this.conditions.selectedCreativeName, this.conditions.selectedCreativeId );
        }
    }

    initMonthRangePicker( fromMonth: string, toMonth: string ) {
        this.monthRangePicker = this.dateRangePickerService.generateMonthRangePickerOptions( fromMonth, toMonth );
    }

    onMonthRangeSelected( momentRange: any ) {
        this.conditions.fromMonth = this.momentService.formatMonth( momentRange.start );
        this.conditions.toMonth = this.momentService.formatMonth( momentRange.end );
    }
}
