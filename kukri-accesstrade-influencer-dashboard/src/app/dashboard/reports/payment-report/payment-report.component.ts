import { slideInOutAnimation } from '../../../shared/animations/index';
import { Component } from '@angular/core';
import { RewardReport, Payment } from '../../../shared/models';
import { MomentService } from '../../../shared/services';

import { PaymentsService } from '../../../shared/services/payments';
import { LocalStorageService } from '../../../shared/services/common';
import { datePipeMonthFormat } from '../../../shared/constants'
import { BaseReportComponent } from '../base-report.component';

@Component( {
    selector: 'app-payment-report',
    styleUrls: ['./payment-report.component.css', '../reports.component.css'],
    templateUrl: './payment-report.component.html',
    animations: [slideInOutAnimation],
    host: { '[@slideInOutAnimation]': '', }
})
export class PaymentReportComponent extends BaseReportComponent {

    currentReport: RewardReport[] = [];
    previousTime: string;
    nextTime: string;
    currentTime: string;
    timeChange: number = 0;
    readonly yearMonthFormat: string = 'YYYY';
    datePipeMonthFormat: string = datePipeMonthFormat;
    countryCode: string = 'ID';
    hasNextTime: boolean;
    constructor(
        protected momentService: MomentService,
        private paymentsService: PaymentsService,
        private localStorageService: LocalStorageService) {
        super(momentService);
    }

    ngOnInit() {
        this.loadReport(); 
    }

    loadReport(): void {
        this.reportDateTime();
        this.initTimeConditions(this.timeChange);
        this.loadReportItems(this.paymentsService.getPayments( this.fromMonth, this.toMonth, this.invoiceNumber ), false);
    }
    
    reportDateTime() {
        this.currentTime = this.getYearWithConditions( this.timeChange );
        this.previousTime = this.getYearWithConditions( this.timeChange + 1 );
        let currentYear = this.getYearWithConditions( 0 );
        if ( this.momentService.getPeriodOfMonths( this.currentTime, currentYear ) < 1 ) {
            this.nextTime = '';
            this.hasNextTime = false;
        } else {
            this.hasNextTime = true;
            this.nextTime = this.getYearWithConditions( this.timeChange - 1 );
        }
    }

    getChangePreviousTime() {
        this.timeChange += 1;
        this.loadReport();
        this.hasNextTime = true;
    }

    getChangeNextTime() {
        if (this.hasNextTime) {
            this.timeChange -= 1;
            this.loadReport();
        }
    }
    
    getYearWithConditions( timeChange: number ): string {
        return this.momentService.formatMonth( this.momentService.getMomentStartDateOfLatestYears( timeChange ), this.yearMonthFormat );
    }
}