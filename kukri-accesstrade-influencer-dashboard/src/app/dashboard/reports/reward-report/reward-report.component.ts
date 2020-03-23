import { slideInOutAnimation } from '../../../shared/animations/index';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent } from '../../../shared/components';
import {
    RewardReport,
    ConversionReportConditions
} from '../../../shared/models';
import {
    MomentService,
    CountryService,
    ReportService,
    SiteService
} from '../../../shared/services';


@Component( {
    selector: 'app-reward-report',
    templateUrl: './reward-report.component.html',
    styleUrls: ['./reward-report.component.css', '../reports.component.css'],
    animations: [slideInOutAnimation],
    host: { '[@slideInOutAnimation]': '', },
    providers: [SiteService]
})

export class RewardReportComponent extends BaseComponent implements OnInit {

    rewardReports: RewardReport[] = [];
    totalRewardRecord = 0;
    throttle = 50;
    scrollDistance = 1;
    scrollUpDistance = 2;
    previousTime: string;
    nextTime: string;
    currentTime: string;
    timeChange: number = 0;
    
    isFailed: boolean;
    zoneId: string;
    country: string;
    
    offset: number = 0;
    limit: number = 20;
    conditions: ConversionReportConditions = new ConversionReportConditions();

    public constructor(
            private router: Router,
            private countryService: CountryService,
            private momentService: MomentService,
            private reportService: ReportService,
            private siteService: SiteService) {
        super();
    }

    ngOnInit() {
        this.loadPeriodTime();
        this.country = 'SG';
    }

    loadPeriodTime() {
        this.currentTime = this.momentService.getMomentStartDateOfLatestMonths(this.timeChange);
        this.previousTime = this.momentService.getMomentStartDateOfLatestMonths(this.timeChange + 1);
        this.nextTime = this.momentService.getMomentStartDateOfLatestMonths(this.timeChange - 1);
        this.offset = 0;
        this.totalRewardRecord = 0;
        this.rewardReports= [];
        this.loadRewardData();
    }

    loadRewardData() {
        this.conditions.fromDate = this.currentTime;
        this.conditions.toDate = this.nextTime;
        this.conditions.offset = this.offset;
        this.conditions.limit = this.limit;
        this.showLoader();
        this.reportService.getConversionGroupedByTransactionReport(this.siteService.getCurrentSiteId(), this.conditions, this.zoneId).subscribe(
                ( rewardReports: RewardReport[] ) => {
                    this.rewardReports = this.rewardReports.concat(rewardReports);
                    this.totalRewardRecord = this.totalRewardRecord + this.limit;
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

    onScrollDown() {
        console.log( 'scrolled down!!' );
        if ( this.totalRewardRecord < 100 && this.totalRewardRecord == this.rewardReports.length) {
            this.offset = this.offset + this.limit;
            this.loadRewardData();
        }
    }

    getChangePreviousTime() {
        this.timeChange += 1;
        this.loadPeriodTime();
    }

    getChangeNextTime() {
        this.timeChange -= 1;
        this.loadPeriodTime();
    }
}
