import { Component, OnInit } from '@angular/core';
import { BaseComponent } from '../../../shared/components';
import { ConversionReportConditions, RewardReport, Payment, Site } from '../../../shared/models';
import { CountryService, ReportService, MomentService, SiteService } from '../../../shared/services';
import { PAYMENT_DATE_FORMAT, apiParamSeparator, socialMediaType } from '../../../shared/constants';

@Component( {
    selector: 'app-latest-report',
    templateUrl: './new-latest-report.component.html',
    styleUrls: ['./new-latest-report.component.css', '../new-reports.component.css'],
})

export class NewLatestReportComponent extends BaseComponent implements OnInit {

    readonly numberOfLatestTransactionReward = 5;
    readonly numberOfLatestPayments = 4;
    readonly paymentDateFormat: string = PAYMENT_DATE_FORMAT;
    rewardReports: RewardReport[] = [];
    payments: Payment[] = [];
    countryCode: string;
    zoneId: string;
    siteId = '0';

    public constructor(
        private countryService: CountryService,
        private reportService: ReportService,
        private momentService: MomentService,
        private siteService: SiteService
    ) {
        super();
        this.siteId = this.siteService.getCurrentSiteId();
    }

    ngOnInit() {
        this.countryCode = this.countryService.getCountryCode();
        this.loadData();
        this.loadPayments();
    }

    loadReportData() {
        const conditions = new ConversionReportConditions( null, null, this.siteId, this.numberOfLatestTransactionReward, 0 );
        this.reportService.getNewConversionGroupedByTransactionReport( conditions ).subscribe(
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
                this.loadReportData();
            }
        );
    }

    loadPayments(): void {
        const toMonth = this.momentService.getMonthToday();
        this.reportService.getPayments( null, toMonth, this.numberOfLatestPayments ).subscribe(
            ( reports: Payment[] ) => {
                this.payments = reports;
            });
    }

    getRewardDetailUrl( rewardReport: RewardReport ): string {
        const parameters: string[] = [
            `transactionId=${rewardReport.transactionId}`,
            `status=${rewardReport.status}`,
            `conversionTime=${rewardReport.conversionTime}`];
        return `/#/dashboard/new-reports/new-reward-detail?${parameters.join( apiParamSeparator )}`;
    }

    moveToDetailPage( rewardReport: RewardReport ) {
        window.location.href = this.getRewardDetailUrl( rewardReport );
    }

    onSocialMediaChanged(site: Site) {
        this.siteId = site.id.toString();
        this.showLoader();
        this.loadReportData();
    }
}
