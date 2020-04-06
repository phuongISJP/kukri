import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { BaseComponent } from '../../../shared/components';
import { ConversionReportConditions, RewardReport } from '../../../shared/models';
import { CountryService, ReportService } from '../../../shared/services';

@Component( {
    selector: 'app-latest-report',
    templateUrl: './latest-report.component.html',
    styleUrls: ['./latest-report.component.css', '../reports.component.css'],
})

export class LatestReportComponent extends BaseComponent implements OnInit {

    readonly numberOfLatestTransactionReward = 5;
    rewardReports: RewardReport[] = [];
    countryCode: string;
    zoneId: string;

    public constructor(
        private location: Location,
        private router: Router,
        private countryService: CountryService,
        private reportService: ReportService
    ) {
        super();
    }

    ngOnInit() {
        this.countryCode = this.countryService.getCountryCode();
        this.loadData();
    }

    public back() {
        this.location.back();
    }

    loadReportData( zoneId: string ) {
        const conditions = new ConversionReportConditions( null, null, this.numberOfLatestTransactionReward, 0 );
        this.reportService.getConversionGroupedByTransactionReport( conditions, zoneId ).subscribe(
            ( rewardReports: RewardReport[] ) => {
                this.rewardReports = rewardReports;
                this.hideLoader();
            }
        );
    }

    loadData() {
        this.showLoader();
        this.countryService.getZoneId().subscribe(
            ( zoneId: string ) => {
                this.zoneId = zoneId;
                this.loadReportData( zoneId );
            }
        );
    }
}
