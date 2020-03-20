import { Component, OnInit } from '@angular/core';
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
        new RewardReport( '2020-03', 'Transaction Id 1', '$1', 'processing' ),
        new RewardReport( '2020-03', 'Transaction Id 2', '$200.00', 'paid' ),
        new RewardReport( '2020-03', 'Transaction Id 3', '$300.00', 'pending' ),
        new RewardReport( '2020-03', 'Transaction Id 4', '$400.00', 'rejected' ),
        new RewardReport( '2020-03', 'Transaction Id 5', '$500.00', 'processing' )];

    timeChange: number = 0;
    lastestReport: boolean = true;

    public constructor( private location: Location,
        protected momentService: MomentService, protected paymentsService: PaymentsService ) {
        super( momentService, paymentsService );
    }

    ngOnInit() {
        this.currentReport = this.getReportData();
        this.initTimeConditions(this.timeChange);
        this.loadReportItems(this.lastestReport);
    }
    
    public back() {
        this.location.back();
    }

    getReportData(): RewardReport[] {
        return this.myArray;
    }
}
