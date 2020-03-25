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

    readonly numberOfLastestTransactionReward = 5;
    rewardReports: RewardReport[] = [];
    countryCode: string;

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
        this.loadCountryCode();
        this.loadReportData();
    }

    loadCountryCode() {
        this.showLoader();
        this.countryService.getPublisherCountryCode().subscribe(
            countryCode => {
                this.countryCode = countryCode;
                this.hideLoader();
            }
        )
    }

    public back() {
        this.location.back();
    }

    getReportData(zoneId: string) {
        const conditions = new ConversionReportConditions(null, null, this.numberOfLastestTransactionReward , 0);
        this.reportService.getConversionGroupedByTransactionReport(this.siteService.getCurrentSiteId(), conditions, zoneId).subscribe(
                ( rewardReports: RewardReport[] ) => {
                    this.rewardReports = rewardReports;
                    this.hideLoader();
                }
        );
    }

    loadReportData() {
        this.showLoader();
        this.countryService.getZoneId().subscribe(
            ( zoneId: string ) => {
                this.getReportData(zoneId);
            }
        )
    }
}
