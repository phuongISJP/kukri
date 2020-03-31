import { slideInOutAnimation } from '../../../shared/animations/index';
import { Component } from '@angular/core';

import { BaseComponent } from '../../../shared/components'
import { localStorageName } from '../../../shared/constants';
import { MomentService } from '../../../shared/services';
import { ReportService } from '../../../shared/services/reports';
import { Payment } from '../../../shared/models';
import {
    PAYMENT_DATE_FORMAT,
    MINIUM_VALID_YEAR,
    PAYMENT_UNPAID_STATUS
} from '../../../shared/constants'

@Component( {
    selector: 'app-payment-report',
    styleUrls: ['./payment-report.component.css', '../reports.component.css'],
    templateUrl: './payment-report.component.html',
    animations: [slideInOutAnimation],
    host: { '[@slideInOutAnimation]': '', }
})
export class PaymentReportComponent extends BaseComponent {

    readonly countryCode: string = localStorage.getItem( localStorageName.countryCode );
    readonly paymentDateFormat: string = PAYMENT_DATE_FORMAT;
    readonly paymentUnpaidStatus: string = PAYMENT_UNPAID_STATUS;
    readonly currentYear = this.momentService.getYear( this.momentService.getMoment() );
    readonly miniumValidYear = MINIUM_VALID_YEAR;
    selectedYear: number;
    payments: Payment[];
    constructor(
        private momentService: MomentService,
        private reportService: ReportService ) {
        super();
    }

    ngOnInit() {
        this.selectedYear = this.currentYear;
        this.loadReport();
    }

    loadReport(): void {
        this.showLoader();
        this.reportService.getPayments( `${this.selectedYear}-01`, `${this.selectedYear}-12` ).subscribe(
            ( reports: Payment[] ) => {
                this.payments = reports.filter( item =>
                    item.status == this.paymentUnpaidStatus 
                    || ( item.status != this.paymentUnpaidStatus && item.paidAmount > 0 ) )
                    .reverse();
                this.hideLoader();
            });
    }

    changeYear( delta: number ) {
        this.selectedYear += delta;
        if ( delta < 0 && this.hasPreviousTime() || delta > 0 && this.hasNextTime() ) {
            this.loadReport();
        }
    }

    hasPreviousTime(): boolean {
        return this.selectedYear > this.miniumValidYear;
    }

    hasNextTime(): boolean {
        return this.selectedYear < this.currentYear;
    }
}
