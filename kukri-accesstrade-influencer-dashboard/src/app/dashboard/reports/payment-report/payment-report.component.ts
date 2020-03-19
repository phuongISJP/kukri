import { slideInOutAnimation } from '../../../shared/animations/index';
import { Component } from '@angular/core';
import { RewardReport, Payment } from '../../../shared/models';
import { MomentService } from '../../../shared/services';

import { PaymentsService } from '../../../shared/services/payments';
import { LocalStorageService } from '../../../shared/services/common';
import { datePipeMonthFormat } from '../../../shared/constants'

@Component( {
    selector: 'app-payment-report',
    styleUrls: ['./payment-report.component.css', '../reports.component.css'],
    templateUrl: './payment-report.component.html',
    animations: [slideInOutAnimation],
    host: { '[@slideInOutAnimation]': '', }
})
export class PaymentReportComponent {

    currentReport: RewardReport[] = [];
    previousTime: string;
    nextTime: string;
    currentTime: string;
    timeChange: number = 0;
    readonly yearMonthFormat: string = 'YYYY';
    fromMonth: string = "2015-03";
    toMonth: string = "2016-04";
    invoiceNumber: string = "";
    monthlyReportDefaultFromMonthsBefore: number = 11;
    payments: Payment[];
    isNoPayment: boolean = true;
    siteId: string =  '';
    datePipeMonthFormat: string = datePipeMonthFormat;

    myArray: RewardReport[] = [
        new RewardReport( 'Jan 2020', 'Transaction Id 1', '$1', 'paid' ),
        new RewardReport( 'Feb 2020', 'Transaction Id 2', '$200.00', 'rejected' ),
        new RewardReport( 'Mar 2020', 'Transaction Id 3', '$300.00', 'pending' ),
        new RewardReport( 'Apr 2020', 'Transaction Id 4', '$400.00', 'rejected' ),
        new RewardReport( 'May 2020', 'Transaction Id 5', '$500.00', '' ),
        new RewardReport( 'Jun 2020', 'Transaction Id 6', '$600.00', '' ),
        new RewardReport( 'July 2020', 'Transaction Id 7', '$700.00', 'approved' ),
        new RewardReport( 'Aug 2020', 'Transaction Id 8', '$800.00', 'pending' ),
        new RewardReport( 'Sep 2020', 'Transaction Id 9', '$900.00', 'pending' ),
        new RewardReport( 'Oct 2020', 'Transaction Id 10', '$1000.00', 'processing' ),
        new RewardReport( 'Nov 2020', 'Transaction Id 11', '$100.00', 'pending' ),
        new RewardReport( 'Dec 2020', 'Transaction Id 12', '$200.00', 'paid' ),];

    constructor(
        private momentService: MomentService,
        private paymentsService: PaymentsService,
        private localStorageService: LocalStorageService) {
        this.siteId = this.localStorageService.getStringItem('currentSiteId');
    }
    ngOnInit() {
        this.loadReport(); 
        this.paymentsService.getPayments( this.fromMonth, this.toMonth, this.invoiceNumber ).subscribe(
            (payments: Payment[]) => {
                this.payments = payments;
            },
            error => {
                this.isNoPayment = true;
            }
        );
    }

    getReportData(): RewardReport[] {
        return this.myArray;
    }

    getChangePreviousTime() {
        this.timeChange += 1;
        this.loadReport();
    }

    getChangeNextTime() {
        this.timeChange -= 1;
        this.loadReport();
    }

    loadReport(): void {
        this.currentReport = this.getReportData();
        this.currentTime = this.momentService.formatMonth( this.momentService.getMomentStartDateOfLatestYears( this.timeChange ), this.yearMonthFormat );
        this.previousTime = this.momentService.formatMonth( this.momentService.getMomentStartDateOfLatestYears( this.timeChange + 1 ), this.yearMonthFormat );
        this.nextTime = this.momentService.formatMonth( this.momentService.getMomentStartDateOfLatestYears( this.timeChange - 1 ), this.yearMonthFormat );
    }


    initMonthRangePicker() {
        this.fromMonth = this.momentService.getMonthMonthsBefore( this.monthlyReportDefaultFromMonthsBefore );
        this.toMonth = this.momentService.getMonthToday();
    }
}