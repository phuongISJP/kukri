import { Component, OnInit } from '@angular/core';

import { BaseComponent } from '../../../shared/components'
import { MomentService } from '../../../shared/services';
import { PaymentsService } from '../../../shared/services/payments';
import { RewardReport, Payment } from '../../../shared/models';
import { localStorageName, PAYMENT_DATE_FORMAT, PAYMENT_UNPAID_STATUS } from '../../../shared/constants';

@Component( {
    selector: 'app-lastest-report',
    templateUrl: './lastest-report.component.html',
    styleUrls: ['./lastest-report.component.css', '../reports.component.css']
})

export class LastestReportComponent extends BaseComponent {

    readonly countryCode: string = localStorage.getItem( localStorageName.countryCode );
    readonly numberOfLatestPayments = 4;
    readonly paymentStatusUnpaid = PAYMENT_UNPAID_STATUS;
    readonly paymentDateFormat: string = PAYMENT_DATE_FORMAT;
    currentYear = this.momentService.getYear( this.momentService.getMoment() );
    payments: Payment[];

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
        this.paymentsService.getPayments( `${this.currentYear}-01`, `${this.currentYear}-12` ).subscribe(
            ( reports: Payment[] ) => {
                this.payments = reports.filter( item => (item.status != this.paymentStatusUnpaid && item.paidAmount > 0));
                this.payments = this.getLatestPayments();
                this.hideLoader();
            });
    }

    getLatestPayments() {
        return this.payments.slice( -this.numberOfLatestPayments );
    }
}
