import { slideInOutAnimation } from '../../../shared/animations/index';
import { Component } from '@angular/core';
import {
    RewardReport
} from '../../../shared/models';
import {
    MomentService
} from '../../../shared/services';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

@Component( {
    selector: 'app-show-payments',
    styleUrls: ['./show-payments.component.css'],
    templateUrl: './show-payments.component.html',
    animations: [slideInOutAnimation],
    host: { '[@slideInOutAnimation]': '', }
})
export class ShowPaymentsComponent {

    currentReport: RewardReport[] = [];
    lastMonth: string;
    nextMonth: string;
    currentMonth: string;
    sum = 100;
    throttle = 50;
    scrollDistance = 1;
    scrollUpDistance = 2;
    readonly yearMonthFormat: string = 'YYYY';

    myArray: RewardReport[] = [
        new RewardReport( 'Jan 2020', 'Transaction Id 1', '$1', 'paid' ),
        new RewardReport( 'Feb 2020', 'Transaction Id 2', '$200.00', 'rejected' ),
        new RewardReport( 'Mar 2020', 'Transaction Id 3', '$300.00', 'pending' ),
        new RewardReport( 'Apr 2020', 'Transaction Id 4', '$400.00', 'rejected' ),
        new RewardReport( 'May 2020', 'Transaction Id 5', '$500.00', '' ),
        new RewardReport( 'Jun 2020', 'Transaction Id 6', '$600.00', '' ),
        new RewardReport( 'July 2020', 'Transaction Id 7', '$700.00', 'approved' ),
        new RewardReport( 'Aug 2020', 'Transaction Id 8', '$800.00', 'pending' ),
        new RewardReport( 'Sep 2020', 'Transaction Id 9', '$900.00', 'pending' ),
        new RewardReport( 'Oct 2020', 'Transaction Id 10', '$1000.00', 'processing' ),
        new RewardReport( 'Nov 2020', 'Transaction Id 11', '$100.00', 'pending' ),
        new RewardReport( 'Dec 2020', 'Transaction Id 12', '$200.00', 'paid' ),];


    public constructor( private location: Location, private router: Router,
        private momentService: MomentService ) {
    }

    ngOnInit() {
        this.currentReport = this.getReportData();
        this.currentMonth = this.momentService.formatMonth( this.momentService.getMoment(), this.yearMonthFormat );
        this.lastMonth = this.momentService.formatMonth( this.momentService.getMomentStartDateOfLatestYears( 1 ), this.yearMonthFormat );
        this.nextMonth = this.momentService.formatMonth( this.momentService.getMomentStartDateOfLatestYears( -1 ), this.yearMonthFormat );
    }

    public back() {
        this.location.back();
    }

    getReportData(): RewardReport[] {
        return this.myArray;
    }

    formatToMonth() {
        return this.momentService.formatMonth( this.momentService.getMoment(), this.yearMonthFormat );
    }
    
    getMonthMonthsBefore( numberOfMonthsBefore: number ): string {
        return this.momentService.formatMonth( this.momentService.getMomentStartDateOfLatestMonths( numberOfMonthsBefore ), this.momentService.longMonthFormat );
    }
}