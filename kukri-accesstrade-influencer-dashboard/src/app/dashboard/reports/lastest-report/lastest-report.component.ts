import { Component, OnInit } from '@angular/core';

import { BaseComponent } from '../../../shared/components'
import { MomentService } from '../../../shared/services';
import { PaymentsService } from '../../../shared/services/payments';
import { RewardReport, Payment } from '../../../shared/models';
import { localStorageName, PAYMENT_UNPAID_STATUS } from '../../../shared/constants';

@Component( {
    selector: 'app-lastest-report',
    templateUrl: './lastest-report.component.html',
    styleUrls: ['./lastest-report.component.css', '../reports.component.css']
})

export class LastestReportComponent extends BaseComponent {

    payments: Payment[];
    reportLastestNumber: number = -4;
    paymentStatusUnpaid = PAYMENT_UNPAID_STATUS;
    fromMonth: string = "2014-03";
    toMonth: string = "2015-04";
    countryCode: string = localStorage.getItem( localStorageName.countryCode );

    currentReport: RewardReport[] = [
        new RewardReport( '2020-03', 'Transaction Id 1', '$1', 'processing' ),
        new RewardReport( '2020-03', 'Transaction Id 2', '$200.00', 'paid' ),
        new RewardReport( '2020-03', 'Transaction Id 3', '$300.00', 'pending' ),
        new RewardReport( '2020-03', 'Transaction Id 4', '$400.00', 'rejected' ),
        new RewardReport( '2020-03', 'Transaction Id 5', '$500.00', 'processing' )];

    public constructor(
        private momentService: MomentService,
        private paymentsService: PaymentsService ) {
        super();
    }

    ngOnInit() {
        this.showLoader();
        this.loadReport();
    }

    loadReport(): void {
        this.initTimeConditions();
        this.paymentsService.getPayments( this.fromMonth, this.toMonth ).subscribe(
            ( reports: Payment[] ) => {
                this.payments = reports.filter( item => item.status != this.paymentStatusUnpaid );
                this.payments = this.payments.slice( this.reportLastestNumber );
                this.hideLoader();
            });
    }

    initTimeConditions(): void {
        this.fromMonth = this.momentService.formatMonth( this.momentService.getMomentStartDateOfLatestYears( 0 ) );
        this.toMonth = this.momentService.getMonthToday();
    }
}
