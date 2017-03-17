import { Component } from '@angular/core';

import { PaymentsService } from '../../shared/services'
import { Payment, Month } from '../../shared/models';
import { NumberPipe } from '../../shared/pipes'
import { env } from '../../../environments/environment';
import { PaymentStatus } from '../../shared/constants'
import * as moment from 'moment';

@Component( {
    templateUrl: 'payments.component.html'
})

export class PaymentsComponent {
    fromMonth: Date;
    toMonth: Date;
    isLoading: boolean = true;
    payments: Payment[];
    datePickerMode: string = "month";
    showFromMonthPicker: boolean = false;
    showToMonthPicker: boolean = false;
    minimunAmount: number = env.minimumAmount;
    currencyCode: string = env.currencyCode;
    paymentStatus = PaymentStatus;
    requestMonth = new Month();
    isSuccessed: boolean;
    isFailed: boolean;
    isReportedProblem: boolean;
    reportedProblemMonth: string;
    requestSuccessedContents: string;
    requestFailedContents: string;
    
    constructor(private paymentsService: PaymentsService, private numberPipe: NumberPipe) {
    }
    
    ngOnInit() {
        this.fromMonth = moment(new Date()).add(-1, 'year').toDate();
        this.toMonth = new Date();
        this.getPayments();
    }
    
    searchPayments() {
        this.isSuccessed = false;
        this.isFailed = false;
        this.getPayments();
    }
    
    getPayments() {
        this.isLoading = true;
        let fromMonth: string = moment(this.fromMonth).format("YYYY-MM");
        let toMonth: string = moment(this.toMonth).format("YYYY-MM");
        
        this.paymentsService.getPayments(fromMonth, toMonth).subscribe(
            (payments: Payment[]) => {
                this.payments = this.getCheckedStatusPayment(payments);
                this.isLoading = false;
            },
            error => {
                this.isLoading = false;
            }
        )
    }
    
    getCheckedStatusPayment(payments: Payment[]): Payment[] {
        this.isReportedProblem = false;
        let existsLastUnpaid: boolean = false;
        let paidMonths: Array<string> = new Array<string>();
        let lastMonth = moment().add(-1, 'month').format('YYYY-MM');
    
        for (let i = payments.length - 1; i >= 0; i--) {
            let payment: Payment = payments[i];
            let paymentStatus: string = payment.status;
        
            // check last unpaid payment for setting button.
            if (PaymentStatus.unpaid == paymentStatus && !existsLastUnpaid && lastMonth == payment.rewardApprovedMonth) {
                
                //TODO include checking monthly closing on last month.
                existsLastUnpaid = true;
                payments[i].isLastUnpaid = true;
                
             // check last each paid month for setting button.
            } else if (PaymentStatus.paid == paymentStatus) {
                if (paidMonths.lastIndexOf(payment.paymentMonth) < 0) {
                    payments[i].isLastPaid = true;
                    paidMonths.push(payment.paymentMonth);
                } else {
                    continue;
                }
                
             // if problem reported, don't show any action button.
            } else if (PaymentStatus.problemReported == paymentStatus) {
                this.isReportedProblem = true;
                this.reportedProblemMonth = payments[i].rewardApprovedMonth;
                break;
            }
        }
        
        return payments;
    }
    
    changeShowFromMonthPicker() {
        if (this.showFromMonthPicker == true) {
            this.showFromMonthPicker = false;
        } else {
            this.showFromMonthPicker = true;
        }
    }
    
    changeShowToMonthPicker() {
        if (this.showToMonthPicker == true) {
            this.showToMonthPicker = false;
        } else {
            this.showToMonthPicker = true;
        }
    }
    
    requestPayments(rewardMonth) {
        this.isLoading = true;
        this.isSuccessed = false;
        this.isFailed = false;
        this.requestMonth.month = rewardMonth;
        this.paymentsService.requestPayments(this.requestMonth).subscribe(
                success => {
                    this.isSuccessed = true;
                    this.requestSuccessedContents = 'Payout requested';
                    this.getPayments();
                },
                error => {
                    this.isFailed = true;
                    this.requestFailedContents = 'request the payout';
                    this.isLoading = false;
                }
        );
    }
    
    requestConfirm(paidMonth) {
        this.isLoading = true;
        this.isSuccessed = false;
        this.isFailed = false;
        this.requestMonth.month = paidMonth;
        this.paymentsService.requestConfirm(this.requestMonth).subscribe(
                success => {
                    this.isSuccessed = true;
                    this.requestSuccessedContents = 'Payment confirmed';
                    this.getPayments();
                },
                error => {
                    this.isFailed = true;
                    this.requestFailedContents = 'confirm the payment';
                    this.isLoading = false;
                }
        );
    }
    
    requestReportProblem(rewardMonth) {
        this.isLoading = true;
        this.isSuccessed = false;
        this.isFailed = false;
        this.requestMonth.month = rewardMonth;
        this.paymentsService.requestReportProblem(this.requestMonth).subscribe(
                success => {
                    this.isSuccessed = true;
                    this.requestSuccessedContents = 'Problem reported';
                    this.getPayments();
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                    this.requestFailedContents = 'report the problem';
                }
        );
    }
    
    getRequestPayoutConfirmationMessage(payment: Payment): string {
        let unpaidAmount = this.numberPipe.transform(payment.unpaidAmount);
        return `Are you sure you'd like to request a payout of ${unpaidAmount} ${env.currencyCode} for ${payment.rewardApprovedMonth}?`;
    }
    
    getRequestConfirmConfirmationMessage(payment: Payment): string {
        return `Are you sure you'd like to confirm the payment for ${payment.paymentMonth}?`;
    }
    
    getRequestProblemConfirmationMessage(payment: Payment): string {
        return `Are you sure you'd like to report a problem for the payment of ${payment.rewardApprovedMonth}?`;
    }
}
