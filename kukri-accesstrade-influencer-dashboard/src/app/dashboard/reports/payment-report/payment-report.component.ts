import { slideInOutAnimation } from '../../../shared/animations/index';
import { Component } from '@angular/core';
import {
    RewardReport
} from '../../../shared/models';
import {
    MomentService
} from '../../../shared/services';
import { Router } from '@angular/router';

@Component( {
    selector: 'app-payment-report',
    styleUrls: ['./payment-report.component.css', '../reports.component.css'],
    templateUrl: './payment-report.component.html',
    animations: [slideInOutAnimation],
    host: { '[@slideInOutAnimation]': '', }
})
export class PaymentReportComponent {

    currentReport: RewardReport[] = [];
    previousTime: string;
    nextTime: string;
    currentTime: string;
    timeChange: number = 0;
    readonly yearMonthFormat: string = 'YYYY';

    public constructor(private router: Router, private momentService: MomentService ) {
    }

    ngOnInit() {
        this.loadReport();
    }

    getChangePreviousTime() {
        this.timeChange += 1;
        this.loadReport();
    }

    getChangeNextTime() {
        this.timeChange -= 1;
        this.loadReport();
    }

    loadReport(): void {
        this.currentTime = this.momentService.formatMonth( this.momentService.getMomentStartDateOfLatestYears( this.timeChange ), this.yearMonthFormat );
        this.previousTime = this.momentService.formatMonth( this.momentService.getMomentStartDateOfLatestYears( this.timeChange + 1 ), this.yearMonthFormat );
        this.nextTime = this.momentService.formatMonth( this.momentService.getMomentStartDateOfLatestYears( this.timeChange - 1 ), this.yearMonthFormat );
    }

}