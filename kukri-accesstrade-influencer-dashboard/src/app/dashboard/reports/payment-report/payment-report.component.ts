import { slideInOutAnimation } from '../../../shared/animations/index';
import { Component } from '@angular/core';

import { BaseComponent } from '../../../shared/components'
import { localStorageName } from '../../../shared/constants';
import { MomentService } from '../../../shared/services';
import { PaymentsService } from '../../../shared/services/payments';
import { Payment } from '../../../shared/models';
import { PAYMENT_DATE_FORMAT, PAYMENT_UNPAID_STATUS, PREVIOUS_YEAR_PERIOD } from '../../../shared/constants'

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
    previousYearPeriod = PREVIOUS_YEAR_PERIOD;
    datePipeMonthFormat: string = PAYMENT_DATE_FORMAT;
    fromMonth: string = "";
    toMonth: string = "";
    payments: Payment[];
    periodChange: number = 0;
    currentTime: number = this.momentService.yearNumber( this.momentService.getMoment() );
    constructor(
        private momentService: MomentService,
        private paymentsService: PaymentsService ) {
        super();
    }

    ngOnInit() {
        this.showLoader();
        this.loadReport();
        this.hideLoader();
    }

    loadReport(): void {
        this.initTimeConditions();
        this.paymentsService.getPayments( this.fromMonth, this.toMonth ).subscribe(
            ( reports: Payment[] ) => {
                this.payments = reports.filter( item => item.status != this.paymentStatusUnpaid );
            });
    }

    changeYear( delta: number ) {
        this.showLoader();
        this.periodChange -= delta;
        this.currentTime += delta;
        if ( delta < 0 && this.hasPreviousTime() || delta > 0 && this.hasNextTime() ) {
            this.loadReport();
        }
        this.hideLoader();
    }

    hasPreviousTime(): boolean {
        return this.currentTime > this.previousYearPeriod;
    }

    hasNextTime(): boolean {
        return this.currentTime < this.momentService.yearNumber( this.momentService.getMoment() );
    }

    initTimeConditions(): void {
        this.fromMonth = this.momentService.formatMonth( this.momentService.getMomentStartDateOfLatestYears( this.periodChange ) );
        if ( this.periodChange == 0 ) {
            this.toMonth = this.momentService.getMonthToday();
        } else {
            this.toMonth = this.momentService.formatMonth( this.momentService.getMomentEndDateOfLatestYears( this.periodChange ) );
        }
    }
}
