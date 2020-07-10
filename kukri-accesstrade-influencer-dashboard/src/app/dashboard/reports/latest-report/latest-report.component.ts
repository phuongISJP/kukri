import { Component, OnInit } from '@angular/core';
import { BaseComponent } from '../../../shared/components';
import { ConversionReportConditions, RewardReport, Payment } from '../../../shared/models';
import { CountryService, ReportService, MomentService } from '../../../shared/services';
import { PAYMENT_DATE_FORMAT, apiParamSeparator } from '../../../shared/constants';

@Component( {
    selector: 'app-latest-report',
    templateUrl: './latest-report.component.html',
    styleUrls: ['./latest-report.component.css', '../reports.component.css'],
})

export class LatestReportComponent extends BaseComponent implements OnInit {

    readonly numberOfLatestTransactionReward = 5;
    readonly numberOfLatestPayments = 4;
    readonly paymentDateFormat: string = PAYMENT_DATE_FORMAT;
    rewardReports: RewardReport[] = [];
    payments: Payment[] = [];
    countryCode: string;
    zoneId: string;

    public constructor(
        private countryService: CountryService,
        private reportService: ReportService,
        private momentService: MomentService
    ) {
        super();
    }

    ngOnInit() {
        this.countryCode = this.countryService.getCountryCode();
        this.loadData();
        this.loadPayments();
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

    loadPayments(): void {
        const toMonth = this.momentService.getMonthToday();
        this.reportService.getPayments( null, toMonth, this.numberOfLatestPayments ).subscribe(
            ( reports: Payment[] ) => {
                this.payments = reports;
            });
    }

    getRewardDetailUrl( rewardReport: RewardReport ): string {
        let parameters: string[] = [
            `transactionId=${rewardReport.transactionId}`,
            `status=${rewardReport.status}`,
            `conversionTime=${rewardReport.conversionTime}`];
        return `/#/dashboard/reports/reward-detail?${parameters.join( apiParamSeparator )}`;
    }

    moveToDetailPage( rewardReport: RewardReport ) {
        window.location.href = this.getRewardDetailUrl( rewardReport );
    }
}
