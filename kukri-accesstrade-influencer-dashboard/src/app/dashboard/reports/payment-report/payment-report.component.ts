import { slideInOutAnimation } from '../../../shared/animations/index';
import { Component } from '@angular/core';

import { BaseComponent } from '../../../shared/components'
import { localStorageName } from '../../../shared/constants';
import { MomentService } from '../../../shared/services';
import { PaymentsService } from '../../../shared/services/payments';
import { Payment } from '../../../shared/models';
import { PAYMENT_DATE_FORMAT, PAYMENT_UNPAID_STATUS, MINIUM_VALID_YEAR } from '../../../shared/constants'

@Component( {
    selector: 'app-payment-report',
    styleUrls: ['./payment-report.component.css', '../reports.component.css'],
    templateUrl: './payment-report.component.html',
    animations: [slideInOutAnimation],
    host: { '[@slideInOutAnimation]': '', }
})
export class PaymentReportComponent extends BaseComponent {

    readonly countryCode: string = localStorage.getItem( localStorageName.countryCode );
    readonly paymentStatusUnpaid = PAYMENT_UNPAID_STATUS;
    readonly paymentDateFormat: string = PAYMENT_DATE_FORMAT;
    readonly currentYear = this.momentService.getYear( this.momentService.getMoment() );
    readonly miniumValidYear = MINIUM_VALID_YEAR;
    selectedYear: number;
    payments: Payment[];
    constructor(
        private momentService: MomentService,
        private paymentsService: PaymentsService ) {
        super();
    }

    ngOnInit() {
        this.showLoader();
        this.selectedYear = this.currentYear;
        this.loadReport();
        this.hideLoader();
    }

    loadReport(): void {
        this.paymentsService.getPayments( `${this.selectedYear}-01`, `${this.selectedYear}-12` ).subscribe(
            ( reports: Payment[] ) => {
                this.payments = reports.filter( item => (item.status != this.paymentStatusUnpaid && item.paidAmount > 0));
            });
    }

    changeYear( delta: number ) {
        this.showLoader();
        this.selectedYear += delta;
        if ( delta < 0 && this.hasPreviousTime() || delta > 0 && this.hasNextTime() ) {
            this.loadReport();
        }
        this.hideLoader();
    }

    hasPreviousTime(): boolean {
        return this.selectedYear > this.miniumValidYear;
    }

    hasNextTime(): boolean {
        return this.selectedYear < this.currentYear;
    }
}
