import { Component } from '@angular/core';

import {
    CountryService,
    DateRangePickerService,
    MomentService,
    PaymentsService,
    LocalizationService
} from '../../shared/services';
import {
    MinimumPaymentDetails,
    Payment,
    PopupConfiguration
} from '../../shared/models';
import {
    datePipeMonthFormat,
    datePipeDateFormat,
    monthlyReportDefaultFromMonthsBefore,
    PaymentStatus,
    defaultPopupOptions
} from '../../shared/constants'
import { forkJoin } from 'rxjs/observable/forkJoin';
import { MatDialog } from '@angular/material';
import { InvoiceDetailsComponent } from './invoice-details/invoice-details.component';
import { RewardPendingDetailsComponent } from './reward-pending-details/reward-pending-details.component';

@Component({
    templateUrl: 'payments.component.html',
    styleUrls: ['payments.component.scss']
})

export class PaymentsComponent {

    payments: Payment[];
    paymentStatus = PaymentStatus;
    hasReportedProblem: boolean;
    reportedProblemMonth: string;
    datePipeMonthFormat: string = datePipeMonthFormat;
    datePipeDateFormat: string = datePipeDateFormat;
    checkOptions: { [invoiceNumber: string]: boolean; } = {};
    alertDownloadFailed: boolean = true;
    isDownloadAllow: boolean = false;
    monthRangePicker: any;
    publisherCurrency: string;
    paymentMinimumAmount: number;
    confirmedRewardAmount: number = 50000;

    isLoading: boolean;
    isFailed: boolean = true;
    fromMonth: string = "";
    toMonth: string = "";
    invoiceNumber: string = "";
    isCheckedAll: boolean;
    isShowPopupInvoiceItem: boolean = false;
    totalPaymentsCount: number = 0;
    currentPageSize: number =  10;
    currentPage: number = 1;
    currentPageData: Payment[];
    month: string = 'Month';
    constructor(
        private paymentsService: PaymentsService,
        private momentService: MomentService,
        private dateRangePickerService: DateRangePickerService,
        private countryService: CountryService,
        private dialog: MatDialog) {
    }

    ngOnInit() {
        this.initMonthRangePicker();
        this.getMinimumPaymentDetails();
        this.searchPayments();
    }

    searchPayments(): void {
        this.isLoading = true;
        this.payments = [new Payment('ATTH202009-97', '2020/05/01', 2960.56, 0, -320.44, -2960.56, 'Nov 18 2020'),
        new Payment('ATTH202009-98', '2020/05/01', 2960.56, 0, -320.44, -2960.56, '2021/05/31'),
        new Payment('ATTH202009-99', '2020/05/01', 2960.56, 0, -320.44, -2960.56, '2021/05/31')
        ];
        this.isLoading = false;
    }
    getMinimumPaymentDetails(): void {
        this.countryService.getMinimumPaymentDetails().subscribe(
            (minimumPaymentDetails: MinimumPaymentDetails) => {
                this.publisherCurrency = minimumPaymentDetails.currency;
                this.paymentMinimumAmount = Number(minimumPaymentDetails.minimumAmount);
            }
        );
    }

    toggleCheckItem(invoiceNumber: string, event: any): void {
        this.isDownloadAllow = false;
        this.checkOptions[invoiceNumber] = event.target.checked;
        if (event.target.checked) {
            this.isDownloadAllow = true;
            return;
        }
        for (let payment of this.payments) {
            if (this.checkOptions[payment.invoiceNumber]) {
                this.isDownloadAllow = true;
                return;
            }
        }
    }

    download(): void {
        this.isLoading = true;
        let targetInvoiceNumbers: string[] = this.createTargetInvoiceNumbers();
        this.paymentsService.downloadInvoice(targetInvoiceNumbers).subscribe(
            result => {
                this.isLoading = false;
            },
            error => {
                this.alertDownloadFailed = !this.alertDownloadFailed;
                this.isLoading = false;
            }
        );
    }

    createTargetInvoiceNumbers(): string[] {
        let targetInvoiceNumbers: string[] = [];
        for (let payment of this.payments) {
            const invoiceNumber = payment.invoiceNumber;
            if (this.checkOptions[invoiceNumber]
                && targetInvoiceNumbers.indexOf(invoiceNumber) === -1) {
                targetInvoiceNumbers.push(invoiceNumber);
            }
        }
        return targetInvoiceNumbers;
    }

    initMonthRangePicker() {
        this.fromMonth = this.momentService.getMonthMonthsBefore(monthlyReportDefaultFromMonthsBefore);
        this.toMonth = this.momentService.getMonthToday();
        this.monthRangePicker = this.dateRangePickerService.generateMonthRangePickerOptions(this.fromMonth, this.toMonth);
    }

    onMonthRangeSelected(momentRange: any) {
        this.fromMonth = this.momentService.formatMonth(momentRange.start);
        this.toMonth = this.momentService.formatMonth(momentRange.end);
    }
    showPopupInvoiceDetails() {
        const dialogRef = this.dialog.open(InvoiceDetailsComponent);
    }
    showPopupRewardPendingDetails() {
        const dialogRef = this.dialog.open(RewardPendingDetailsComponent);
    }

    getProgressBarClass(): any {
        return {
            'progress-bar-success': this.confirmedRewardAmount >= this.paymentMinimumAmount,
            'progress-bar-warning': this.confirmedRewardAmount < this.paymentMinimumAmount,
        }
    }

    getProgress(): number {
        if (this.confirmedRewardAmount > 0) {
            const percent = this.confirmedRewardAmount / this.paymentMinimumAmount * 100;
            if (percent > 5)
                return percent;
            else {
                return 5;
            }
        } else {
            return 0;
        }
    }

    checkUncheckAll(event: any): void{
        if(event.target.checked == true){
            this.isCheckedAll = true;
        }else{
            this.isCheckedAll = false;
        }
        
    }
}
