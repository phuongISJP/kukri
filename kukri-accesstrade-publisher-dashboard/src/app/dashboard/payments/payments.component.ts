import { Component/*, HostListener, ViewChild, ElementRef*/ } from '@angular/core';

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
    requestedContents: string;
    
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
                this.payments = this.checkStatusPayment(payments);
                this.isLoading = false;
            },
            error => {
                this.isLoading = false;
            }
        )
    }
    
    checkStatusPayment(payments: Payment[]): Payment[] {
        this.isReportedProblem = false;
        let existsLastUnpaid: boolean = false;
        let paidMonths: Array<string> = new Array<string>();
    
        for (let i = payments.length - 1; i >= 0; i--) {
            let payment: Payment = payments[i];
            let paymentStatus: string = payment.status;
        
            // check last unpaid payment for setting button.
            if (PaymentStatus.unpaid == paymentStatus && !existsLastUnpaid) {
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
        this.requestedContents = "payout";
        this.requestMonth.month = rewardMonth;
        this.paymentsService.requestPayments(this.requestMonth).subscribe(
                success => {
                    this.isSuccessed = true;
                    this.getPayments();
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
        );
    }
    
    requestConfirm(paidMonth) {
        this.isLoading = true;
        this.isSuccessed = false;
        this.isFailed = false;
        this.requestedContents = "confirm";
        this.requestMonth.month = paidMonth;
        this.paymentsService.requestConfirm(this.requestMonth).subscribe(
                success => {
                    this.isSuccessed = true;
                    this.getPayments();
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
        );
    }
    
    requestReportProblem(rewardMonth) {
        this.isLoading = true;
        this.isSuccessed = false;
        this.isFailed = false;
        this.requestedContents = "report problem";
        this.requestMonth.month = rewardMonth;
        this.paymentsService.requestReportProblem(this.requestMonth).subscribe(
                success => {
                    this.isSuccessed = true;
                    this.getPayments();
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
        );
    }
    
    getRequestPayoutConfirmationMessage(payment: Payment): string {
        let unpaidAmount = this.numberPipe.transform(payment.unpaidAmount);
        return `Are you sure request payout ${unpaidAmount} ${env.currencyCode} on ${payment.rewardApprovedMonth}`;
    }
    
    getRequestConfirmConfirmationMessage(payment: Payment): string {
        return `Are you sure request confirm on paid month ${payment.paymentMonth}`;
    }
    
    getRequestProblemConfirmationMessage(payment: Payment): string {
        return `Are you sure request problem on ${payment.rewardApprovedMonth}`;
    }
    
//    @HostListener('document:click', ['$event.target'])
//    onClick(target: HTMLElement) {
//    }
}

class Map<T> {
    private items: { [key: string]: T };

    constructor() {
        this.items = {};
    }

    add(key: string, value: T): void {
        this.items[key] = value;
    }

    has(key: string): boolean {
        return key in this.items;
    }

    get(key: string): T {
        return this.items[key];
    }
}