import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Location, formatDate } from '@angular/common';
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
    isFailed: boolean;
    zoneId: string;
    country: string;

    conditions: ConversionReportConditions = new ConversionReportConditions();

    public constructor(
            private location: Location,
            private router: Router,
            private countryService: CountryService,
            private reportService: ReportService,
            private siteService: SiteService
            ) {
        super();
    }

    ngOnInit() {
        this.loadZoneId();
        this.getReportData();
        this.country = 'SG';
    }

    public back() {
        this.location.back();
    }

    getReportData() {
        this.conditions.offset = 0;
        this.conditions.limit = 5;
        this.conditions.fromDate = null;
        this.conditions.toDate = null;
        this.showLoader();
        this.reportService.getConversionGroupedByTransactionReport(this.siteService.getCurrentSiteId(), this.conditions, this.zoneId).subscribe(
                ( rewardReports: RewardReport[] ) => {
                    this.rewardReports = rewardReports;
                    this.hideLoader();
                },
                error => {
                    this.isFailed = true;
                    this.hideLoader();
                }
        );
    }

    loadZoneId() {
        this.showLoader();
        this.countryService.getZoneId().subscribe(
            ( zoneId: string ) => {
                this.zoneId = zoneId;
                this.hideLoader();
            },
            error => {
                this.isFailed = true;
                this.hideLoader();
            } )
    }
}
