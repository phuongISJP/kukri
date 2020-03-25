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
import { MINIUM_VALID_YEAR_AND_MONTH } from '../../../shared/constants'


@Component( {
    selector: 'app-reward-report',
    templateUrl: './reward-report.component.html',
    styleUrls: ['./reward-report.component.css', '../reports.component.css'],
    animations: [slideInOutAnimation],
    host: { '[@slideInOutAnimation]': '', },
    providers: [SiteService]
})

export class RewardReportComponent extends BaseComponent implements OnInit {

    readonly throttle = 50;
    readonly scrollDistance = 1;
    readonly scrollUpDistance = 2;
    readonly limit: number = 20;
    readonly miniumValidYearAndMonth = MINIUM_VALID_YEAR_AND_MONTH;
    
    zoneId: string;
    countryCode: string;
    previousTime: string;
    nextTime: string;
    currentTime: string;
    timeChange: number = 0;

    rewardReports: RewardReport[] = [];

    public constructor(
            private router: Router,
            private countryService: CountryService,
            private momentService: MomentService,
            private reportService: ReportService,
            private siteService: SiteService) {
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
            }
        )
    }

    loadReportData() {
        this.showLoader();
        this.countryService.getZoneId().subscribe(
            ( zoneId: string ) => {
                this.zoneId = zoneId;
                this.loadPeriodTime();
            })
    }

    loadPeriodTime() {
        this.currentTime = this.momentService.getMomentStartDateOfLatestMonths(this.timeChange);
        this.previousTime = this.momentService.getMomentStartDateOfLatestMonths(this.timeChange + 1);
        this.nextTime = this.momentService.getMomentStartDateOfLatestMonths(this.timeChange - 1);
        this.rewardReports= [];
        this.loadRewardData();
    }

    loadRewardData() {
        const conditions = new ConversionReportConditions(this.currentTime, this.nextTime, this.limit, this.rewardReports.length);
        this.reportService.getConversionGroupedByTransactionReport(this.siteService.getCurrentSiteId(), conditions, this.zoneId).subscribe(
                ( rewardReports: RewardReport[] ) => {
                    this.rewardReports = this.rewardReports.concat(rewardReports);
                    this.hideLoader();
                }
        );
    }

    onScrollDown() {
        if ( this.hasMoreRecord() ) {
            this.loadRewardData();
        }
    }

    hasMoreRecord(): boolean {
        return this.rewardReports.length % this.limit == 0;
    }

    changePeriodTime(delta: number) {
        this.showLoader();
        this.timeChange -= delta;
        this.loadPeriodTime();
    }

    hasPreviousTime(): boolean {
        return this.compareDate(this.momentService.getMonthOfDateWithFormat(this.previousTime, this.momentService.monthFormat), this.miniumValidYearAndMonth);
    }

    hasNextTime(): boolean {
        return !this.compareDate(this.momentService.getMonthOfDateWithFormat(this.nextTime, this.momentService.monthFormat), 
                this.momentService.getMonthOfDateWithFormat(this.momentService.getDateToday(), this.momentService.monthFormat));
    }
    
    compareDate(date1: string, date2: string): boolean {
        return parseInt(date1) > parseInt(date2);
    }
}
