import { slideInOutRightAnimation } from '../../../shared/animations/index';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import {
    RewardReport
} from '../../../shared/models';
import {
    MomentService
} from '../../../shared/services';


@Component( {
    selector: 'app-reward-report',
    templateUrl: './reward-report.component.html',
    styleUrls: ['./reward-report.component.css', '../reports.component.css'],
    animations: [slideInOutRightAnimation],
    host: { '[@slideInOutRightAnimation]': '', }
})

export class RewardReportComponent {

    currentReport: RewardReport[] = [];
    sum = 20;
    throttle = 50;
    scrollDistance = 1;
    scrollUpDistance = 2;
    previousTime: string;
    nextTime: string;
    currentTime: string;
    timeChange: number = 0;

    myArray: RewardReport[] = [
        new RewardReport( this.formatToMonth(), 'Transaction Id 1', '$1', 'paid' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 2', '$200.00', 'rejected' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 3', '$300.00', 'pending' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 4', '$400.00', 'rejected' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 5', '$500.00', '' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 6', '$600.00', '' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 7', '$700.00', 'approved' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 8', '$800.00', 'pending' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 9', '$900.00', 'pending' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 10', '$1000.00', 'processing' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 11', '$100.00', 'pending' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 12', '$200.00', 'paid' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 13', '$300.00', 'pending' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 14', '$400.00', 'paid' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 15', '$500.00', 'paid' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 16', '$600.00', 'pending' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 17', '$700.00', 'processing' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 18', '$800.00', 'approved' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 19', '$900.00', 'pending' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 20', '$100.00', 'pending' )];


    public constructor( private location: Location, private router: Router,
        private momentService: MomentService ) {
    }

    ngOnInit() {
        this.loadReport();
    }

    public back() {
        this.location.back();
    }

    getReportData(): RewardReport[] {
        return this.myArray;
    }

    formatToMonth() {
        return this.momentService.formatMonth( this.momentService.getMoment(), this.momentService.longMonthFormat );
    }

    addItems( startIndex, endIndex, _method ) {
        for ( let i = 0; i < this.sum; ++i ) {
            this.currentReport[i] = new RewardReport( this.formatToMonth(), 'Transaction Id' + i, '$' + i, 'paid' );
        }
    }

    appendItems( startIndex, endIndex ) {
        this.addItems( startIndex, endIndex, 'push' );
    }

    onScrollDown() {
        console.log( 'scrolled down!!' );
        if ( this.sum < 100 ) {
            const start = this.sum;
            this.sum += 20;
            this.appendItems( start, this.sum );
        }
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
        this.currentReport = this.getReportData();
        this.currentTime = this.momentService.formatMonth( this.momentService.getMomentStartDateOfLatestYears( this.timeChange ), this.momentService.longMonthFormat );
        this.previousTime = this.momentService.formatMonth( this.momentService.getMomentStartDateOfLatestYears( this.timeChange + 1 ), this.momentService.longMonthFormat );
        this.nextTime = this.momentService.formatMonth( this.momentService.getMomentStartDateOfLatestYears( this.timeChange - 1 ), this.momentService.longMonthFormat );
    }
}
