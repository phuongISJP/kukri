import { slideInOutAnimation } from '../../../shared/animations';
import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from '../../../shared/components';
import {
    RewardReport,
    ConversionReportConditions,
    Site
} from '../../../shared/models';
import {
    MomentService,
    CountryService,
    LocalStorageService,
    ReportService
} from '../../../shared/services';
import { MINIMUM_VALID_YEAR_AND_MONTH, apiParamSeparator, localStorageName } from '../../../shared/constants';
import { Location } from '@angular/common';


@Component( {
    selector: 'app-reward-report',
    templateUrl: './reward-report.component.html',
    styleUrls: ['../reports.component.css', './reward-report.component.css'],
    animations: [slideInOutAnimation],
    host: { '[@slideInOutAnimation]': '', },
    encapsulation: ViewEncapsulation.None
})

export class RewardReportComponent extends BaseComponent implements OnInit {

    readonly limit: number = 20;
    readonly minimumValidYearAndMonth = MINIMUM_VALID_YEAR_AND_MONTH;
    readonly firstDateOfThisMonth: string = this.momentService.getStartDateOfThisMonth();

    zoneId: string;
    countryCode: string;
    currentTime: string;
    pageTime: string;
    siteId: string;

    rewardReports: RewardReport[] = [];

    public constructor(
        private route: ActivatedRoute,
        private countryService: CountryService,
        private localStorageService: LocalStorageService,
        private momentService: MomentService,
        private reportService: ReportService,
        private location: Location ) {
        super();
    }

    ngOnInit() {
        this.countryCode = this.countryService.getCountryCode();
        this.siteId = this.getSiteIdParameter();
        this.loadReportData();
    }

    loadReportData() {
        this.showLoader();
        this.pageTime = this.localStorageService.getStringItem( localStorageName.pageTime );
        if ( this.pageTime ) {
            this.currentTime = this.pageTime;
            this.localStorageService.removeItem( localStorageName.pageTime );
        } else {
            this.currentTime = this.firstDateOfThisMonth;
        }
        this.countryService.getZoneId().subscribe(
            ( zoneId: string ) => {
                this.zoneId = zoneId;
                this.initializeData();
            });
    }

    initializeData() {
        this.rewardReports = [];
        this.loadRewardData();
    }

    loadRewardData() {
        const conditions = new ConversionReportConditions( this.currentTime, this.getNextTime(), this.siteId ? this.siteId : '0', this.limit, this.rewardReports.length );
        this.reportService.getConversionGroupedByTransactionReport( conditions, this.zoneId ).subscribe(
            ( rewardReports: RewardReport[] ) => {
                this.rewardReports = this.rewardReports.concat( rewardReports );
                this.hideLoader();
            }
        );
    }

    getSiteIdParameter(): string {
        return this.route.snapshot.queryParamMap.get('siteId');
    }

    onScrollDown() {
        if ( this.hasMoreRecord() ) {
            this.loadRewardData();
        }
    }

    hasMoreRecord(): boolean {
        return this.rewardReports.length % this.limit == 0;
    }

    changePeriodTime( delta: number ) {
        this.showLoader();
        this.currentTime = this.momentService.addMonths( this.currentTime, delta );
        this.initializeData();
    }

    getNextTime(): string {
        return this.momentService.addMonths( this.currentTime, 1 );
    }

    getPreviousTime(): string {
        return this.momentService.addMonths( this.currentTime, -1 );
    }

    get hasPreviousTime(): boolean {
        return this.getPreviousTime() >= this.minimumValidYearAndMonth;
    }

    get hasNextTime(): boolean {
        return this.getNextTime() <= this.firstDateOfThisMonth;
    }

    getRewardDetailUrl( rewardReport: RewardReport ): string {
        let parameters: string[] = [
            `transactionId=${rewardReport.transactionId}`,
            `status=${rewardReport.status}`,
            `conversionTime=${rewardReport.conversionTime}`];
        return `/#/dashboard/reports/reward-detail?${parameters.join( apiParamSeparator )}`;
    }

    moveToDetailPage( rewardReport: RewardReport ) {
        this.localStorageService.setItem( localStorageName.pageTime, this.currentTime );
        window.location.href = this.getRewardDetailUrl( rewardReport );
    }

    onSocialMediaChanged(site : Site) {
        this.siteId = site.id.toString();
        this.showLoader();
        this.loadRewardData();
    }

    back() {
        this.location.back();
    }
}
