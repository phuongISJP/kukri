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
    selector: 'app-rewards',
    templateUrl: './show-reports.component.html',
    styleUrls: ['./show-reports.component.css']
})

export class ShowReportsComponent {

    currentReport: RewardReport[] = [];

    myArray: RewardReport[] = [
        new RewardReport( this.formatToMonth(), 'Transaction Id 1', '$1', 'paid' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 2', '$200.00', 'rejected' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 3', '$300.00', 'pending' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 4', '$400.00', 'rejected' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 5', '$500.00', 'processing' )];


    public constructor( private location: Location, private router: Router,
        private momentService: MomentService ) {
    }

    ngOnInit() {
        this.currentReport = this.getReportData();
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
}
