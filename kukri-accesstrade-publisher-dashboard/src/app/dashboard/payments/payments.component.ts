import { Component } from '@angular/core';
import { forkJoin } from 'rxjs/observable/forkJoin';
import {
    BankAccountService,
    CountryService,
    DateRangePickerService,
    MomentService,
    PaymentsService,
} from '../../shared/services';
import {
    MinimumPaymentDetails,
    Payment,
    PaymentSummary,
    CampaignConversionsPending,
    BankAccount
} from '../../shared/models';
import {
    yearMonthPipeFormat,
    datePipeDateFormat,
    monthlyReportDefaultFromMonthsBefore,
    PaymentStatus,
} from '../../shared/constants'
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
    datePipeDateFormat: string = datePipeDateFormat;
    yearMonthPipeFormat: string = yearMonthPipeFormat;
    checkOptions: { [invoiceNumber: string]: boolean; } = {};
    alertDownloadFailed: boolean = true;
    isDownloadAllow: boolean = false;
    monthRangePicker: any;
    publisherCurrency: string;
    paymentMinimumAmount: number;
    availablePayment: number = 0;
    paymentSummary: PaymentSummary;
    campaignConversionsPending: CampaignConversionsPending;

    isLoading: boolean;
    isFailed: boolean;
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
    isChecked: boolean = false;

    shouldShowUpdateBankAccountAlert : boolean = false;
    constructor(
        private paymentsService: PaymentsService,
        private momentService: MomentService,
        private dateRangePickerService: DateRangePickerService,
        private countryService: CountryService,
        private bankAccountService: BankAccountService,
        private dialog: MatDialog) {
    }

    ngOnInit() {
        this.initPaymentData();
        this.initMonthRangePicker();
        this.getMinimumPaymentDetails();
        this.searchPayments();
        this.checkBankAccount();
    }

    initPaymentData() {
        forkJoin([this.paymentsService.getPaymentSummary(),
            this.paymentsService.getCampaignConversionsPending()]).subscribe(
                ([paymentSummary, campaignConversionsPending]: [any, any]) => {
            this.paymentSummary = paymentSummary;
            this.campaignConversionsPending = campaignConversionsPending;
            this.availablePayment = paymentSummary.availablePayment;
        });
    }

    searchPayments(): void {
        this.isLoading = true;
        this.paymentsService.getPayments(this.fromMonth, this.toMonth, this.invoiceNumber).subscribe(data => {
            this.payments = data;
            this.isLoading = false;
        },
        error => {
            this.isLoading = false;
        });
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
            this.checkAndUnCheckAll(this.checkOptions);
            return;
        }
        for (let payment of this.payments) {
            if (this.checkOptions[payment.invoiceNumber]) {
                this.isDownloadAllow = true;
                this.checkAndUnCheckAll(this.checkOptions);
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
                this.isFailed = true;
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

    showPopupInvoiceDetails(invoiceNumber: string) {
        this.isLoading = true;
        this.paymentsService.getInvoiceDetail(invoiceNumber).subscribe(
            result => {
                this.isLoading = false;
                const dialogRef = this.dialog.open(InvoiceDetailsComponent);
                dialogRef.componentInstance.invoiceDetail = result;
            },
            error => {
                this.isLoading = false;
                this.isFailed = true;
            }
        );
    }

    showPopupRewardPendingDetails() {
        const dialogRef = this.dialog.open(RewardPendingDetailsComponent);
        dialogRef.componentInstance.campaignConversionsPending = this.campaignConversionsPending;
    }

    getProgressBarClass(): any {
        return {
            'progress-bar-success': this.availablePayment >= this.paymentMinimumAmount,
            'progress-bar-warning': this.availablePayment < this.paymentMinimumAmount,
        }
    }

    getProgress(): number {
        if (this.availablePayment > 0) {
            const percent = this.availablePayment / this.paymentMinimumAmount * 100;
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
            this.isDownloadAllow = true;
        }else{
            this.isCheckedAll = false;
            this.isDownloadAllow = false;
        }
        this.toggleAllItem();
    }

    toggleAllItem(): void {
        if (this.isCheckedAll) {
            for (let payment of this.payments) {
                this.checkOptions[payment.invoiceNumber] = true;
            }
            this.isDownloadAllow = true;
        } else {
            this.checkOptions = {};
        }
    }

    checkBankAccount() {
        this.bankAccountService.getBankAccount().subscribe(
            (bankAccount: BankAccount) => {
                if (bankAccount && bankAccount.bankId && bankAccount.bankName && bankAccount.branchName && bankAccount.zipCode && bankAccount.address
                    && bankAccount.currency && bankAccount.accountHolderName && bankAccount.accountNumber) {
                    this.shouldShowUpdateBankAccountAlert = false;
                } else {
                    this.shouldShowUpdateBankAccountAlert = true;
                }
            },
            error => { this.shouldShowUpdateBankAccountAlert = true; }
        );
    }

    checkAndUnCheckAll(checkList) : void {
        const checks = this.getCheckedList(checkList);
        if( checks.every( v => v === true) && checks.length === this.payments.length) {
            this.isChecked = true;
        } else {
            this.isChecked = false;
        } 
    }

    getCheckedList(CheckListMap){
        let checkList = new Array();
        Object.keys( CheckListMap ).forEach( key => {
            checkList.push(this.checkOptions[key]);
        });
        return checkList;
    }
}
