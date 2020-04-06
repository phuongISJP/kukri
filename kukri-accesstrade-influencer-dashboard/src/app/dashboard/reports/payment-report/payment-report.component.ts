import { slideInOutAnimation } from '../../../shared/animations';
import { Component } from '@angular/core';

import { BaseComponent } from '../../../shared/components'
import {
    MomentService,
    ReportService,
    CountryService
} from '../../../shared/services';
import { Payment } from '../../../shared/models';
import {
    PAYMENT_DATE_FORMAT,
    MINIMUM_VALID_YEAR
} from '../../../shared/constants'

@Component( {
    selector: 'app-payment-report',
    styleUrls: ['./payment-report.component.css', '../reports.component.css'],
    templateUrl: './payment-report.component.html',
    animations: [slideInOutAnimation],
    host: { '[@slideInOutAnimation]': '', }
})
export class PaymentReportComponent extends BaseComponent {

    readonly countryCode: string = this.countryService.getCountryCode();
    readonly paymentDateFormat: string = PAYMENT_DATE_FORMAT;
    readonly currentYear = this.momentService.getYear( this.momentService.getMoment() );
    readonly minimumValidYear = MINIMUM_VALID_YEAR;
    readonly limit: number = 12;
    selectedYear: number;
    payments: Payment[];

    constructor(
        private momentService: MomentService,
        private reportService: ReportService,
        private countryService: CountryService ) {
        super();
    }

    ngOnInit() {
        this.selectedYear = this.currentYear;
        this.loadReport();
    }

    loadReport(): void {
        this.showLoader();
        this.reportService.getPayments( `${this.selectedYear}-01`, `${this.selectedYear}-12`, this.limit ).subscribe(
            ( reports: Payment[] ) => {
                const latestMonths = this.momentService.getMonthsOfSelectedYear( this.selectedYear, this.hasNextTime() );
                this.payments = latestMonths.map( month => {
                    return new Payment( month, this.findPaidAmountBy( month, reports ) );
                })
                this.hideLoader();
            });
    }

    findPaidAmountBy( month: string, reports: Payment[] ): number {
        const payment = reports.find( report => month === report.paidMonth );
        return payment ? payment.paidAmount : 0;
    }

    changeYear( delta: number ) {
        this.payments = [];
        this.selectedYear += delta;
        this.loadReport();
    }

    hasPreviousTime(): boolean {
        return this.selectedYear > this.minimumValidYear;
    }

    hasNextTime(): boolean {
        return this.selectedYear < this.currentYear;
    }
}
