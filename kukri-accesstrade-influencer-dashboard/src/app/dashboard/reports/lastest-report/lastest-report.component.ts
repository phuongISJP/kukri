import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import {
    RewardReport,
    ConversionReportConditions
} from '../../../shared/models';
import {
    MomentService,
    SiteService,
    CountryService,
    ReportService
} from '../../../shared/services';

@Component( {
    selector: 'app-lastest-report',
    templateUrl: './lastest-report.component.html',
    styleUrls: ['./lastest-report.component.css', '../reports.component.css']
})

export class LastestReportComponent {

    isLoading: boolean;
    isFailed: boolean;
    rewardReports: RewardReport[] = [];

    conditions: ConversionReportConditions;
    zoneId: string;

    myArray: RewardReport[] = [
        new RewardReport( this.formatToMonth(), 'Transaction Id 1', '$1', 'processing' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 2', '$200.00', 'paid' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 3', '$300.00', 'pending' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 4', '$400.00', 'rejected' ),
        new RewardReport( this.formatToMonth(), 'Transaction Id 5', '$500.00', 'processing' )];


    public constructor(
            private location: Location,
            private router: Router,
            private momentService: MomentService,
            private siteService: SiteService,
            private reportService: ReportService,
            private countryService: CountryService) {
        
    }

    ngOnInit() {
        this.rewardReports = this.getReportData();
        this.loadZoneId();
    }

    public back() {
        this.location.back();
    }

    getReportData(): RewardReport[] {
        this.conditions.offset = 5;
        this.conditions.limit = 10;
        this.reportService.getConversionGroupedByTransactionReport(this.siteService.getCurrentSiteId(), this.conditions, this.zoneId ).subscribe(
            ( rewardReports: RewardReport[] ) => {
                this.rewardReports = rewardReports;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
        return this.myArray;
    }

    formatToMonth() {
        return this.momentService.formatMonth( this.momentService.getMoment(), this.momentService.longMonthFormat );
    }

    loadZoneId() {
        this.isLoading = true;
        this.countryService.getZoneId().subscribe(
            ( zoneId: string ) => {
                this.zoneId = zoneId;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            } )
    }
}
