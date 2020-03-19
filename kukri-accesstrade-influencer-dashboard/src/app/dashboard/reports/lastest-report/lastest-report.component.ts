import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { BaseComponent } from '../../../shared/components';
import {
    RewardReport,
    ConversionReportConditions
} from '../../../shared/models';
import {
    MomentService,
    CountryService,
    SiteService,
    ReportService
} from '../../../shared/services';

@Component( {
    selector: 'app-lastest-report',
    templateUrl: './lastest-report.component.html',
    styleUrls: ['./lastest-report.component.css', '../reports.component.css'],
    providers: [SiteService]
})

export class LastestReportComponent extends BaseComponent implements OnInit {

    rewardReports: RewardReport[] = [];

    isLoading: boolean;
    isFailed: boolean;
    zoneId: string;

    conditions: ConversionReportConditions = new ConversionReportConditions();

    public constructor(
            private location: Location,
            private router: Router,
            private momentService: MomentService,
            private countryService: CountryService,
            private reportService: ReportService,
            private siteService: SiteService
            ) {
        super();
    }

    ngOnInit() {
        this.loadZoneId();
        this.getReportData();
    }

    public back() {
        this.location.back();
    }

    getReportData() {
        this.conditions.offset = 5;
        this.conditions.limit = 10;
        this.conditions.fromDate = null;
        this.conditions.toDate = null;
        this.isLoading = true;
        this.reportService.getConversionGroupedByTransactionReport(this.siteService.getCurrentSiteId(), this.conditions, this.zoneId).subscribe(
                ( rewardReports: RewardReport[] ) => {
                    this.rewardReports = rewardReports;
                    this.isLoading = false;
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
        );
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
