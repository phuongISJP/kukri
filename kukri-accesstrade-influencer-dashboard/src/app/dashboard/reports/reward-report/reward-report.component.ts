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
import { MINIUM_VALID_YEAR_AND_MONTH, localStorageName } from '../../../shared/constants'


@Component( {
    selector: 'app-reward-report',
    templateUrl: './reward-report.component.html',
    styleUrls: ['./reward-report.component.css', '../reports.component.css'],
    animations: [slideInOutAnimation],
    host: { '[@slideInOutAnimation]': '', }
})

export class RewardReportComponent extends BaseComponent implements OnInit {

    readonly limit: number = 20;
    readonly miniumValidYearAndMonth = MINIUM_VALID_YEAR_AND_MONTH;
    readonly firstDateOfThisMonth: string = this.momentService.getStartDateOfThisMonth();
    
    zoneId: string;
    countryCode: string;
    currentTime: string;

    rewardReports: RewardReport[] = [];

    public constructor(
            private router: Router,
            private countryService: CountryService,
            private momentService: MomentService,
            private reportService: ReportService) {
        super();
    }

    ngOnInit() {
        this.countryCode = this.countryService.getCountryCode();
        this.loadReportData();
    }

    loadReportData() {
        this.showLoader();
        this.currentTime = this.firstDateOfThisMonth;
        this.countryService.getZoneId().subscribe(
            ( zoneId: string ) => {
                this.zoneId = zoneId;
                this.loadPeriodTime();
            })
    }

    loadPeriodTime() {
        this.rewardReports= [];
        this.loadRewardData();
    }

    loadRewardData() {
        const conditions = new ConversionReportConditions(this.currentTime, this.getNextTime(), this.limit, this.rewardReports.length);
        this.reportService.getConversionGroupedByTransactionReport(conditions, this.zoneId).subscribe(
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
        this.currentTime = this.momentService.addMonths(this.currentTime, delta);
        this.loadPeriodTime();
    }

    getNextTime(): string {
        return this.momentService.addMonths(this.currentTime, 1);
    }

    getPreviousTime(): string {
        return this.momentService.addMonths(this.currentTime, -1);
    }

    get hasPreviousTime(): boolean {
        return this.getPreviousTime() >= this.miniumValidYearAndMonth;
    }

    get hasNextTime(): boolean {
        return this.getNextTime() <= this.firstDateOfThisMonth;
    }
}
