import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { RewardReport, Payment } from '../../../shared/models';
import { MomentService } from '../../../shared/services';
import { BaseReportComponent } from '../base-report.component';
import { PaymentsService } from '../../../shared/services/payments';

@Component( {
    selector: 'app-lastest-report',
    templateUrl: './lastest-report.component.html',
    styleUrls: ['./lastest-report.component.css', '../reports.component.css']
})

export class LastestReportComponent extends BaseReportComponent {

    currentReport: RewardReport[] = [];

    myArray: RewardReport[] = [
        new RewardReport( this.formatToMonth(), 'Transaction Id 1', '$1', 'processing' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 2', '$200.00', 'paid' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 3', '$300.00', 'pending' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 4', '$400.00', 'rejected' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 5', '$500.00', 'processing' )];

    timeChange: number = 0;

    public constructor( private location: Location, private router: Router,
            protected momentService: MomentService, private paymentsService: PaymentsService ) {
        super(momentService);
    }

    ngOnInit() {
        this.currentReport = this.getReportData();
        this.initTimeConditions(this.timeChange);
        this.loadPaymentReport();
    }
    
    loadPaymentReport(): void {
        this.loadReportItems( this.paymentsService.getPayments( this.fromMonth, this.toMonth, this.invoiceNumber ), true);
    }

    public back() {
        this.location.back();
    }

    getReportData(): RewardReport[] {
        return this.myArray;
    }

    formatToMonth() {
        return this.momentService.formatMonth( this.momentService.getMoment(), this.momentService.longMonthFormat );
    }
}
