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

    countryCode: string = localStorage.getItem( localStorageName.countryCode );
    paymentStatusUnpaid = PAYMENT_UNPAID_STATUS;
    previousYearPeriod = MINIUM_VALID_YEAR;
    paymentDateFormat: string = PAYMENT_DATE_FORMAT;
    readonly currentYear = this.momentService.yearNumber( this.momentService.getMoment() );
    selectedYear: number;
    payments: Payment[];
    periodChange: number = 0;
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
                this.payments = reports.filter( item => item.status != this.paymentStatusUnpaid );
            });
    }

    changeYear( delta: number ) {
        this.showLoader();
        this.periodChange -= delta;
        this.selectedYear += delta;
        if ( delta < 0 && this.hasPreviousTime() || delta > 0 && this.hasNextTime() ) {
            this.loadReport();
        }
        this.hideLoader();
    }

    hasPreviousTime(): boolean {
        return this.selectedYear > this.previousYearPeriod;
    }

    hasNextTime(): boolean {
        return this.selectedYear < this.momentService.yearNumber( this.momentService.getMoment() );
    }
}
