import { Component, OnInit } from '@angular/core';
import { BaseComponent } from '../../../shared/components';
import { ConversionReportConditions, RewardReport, Payment } from '../../../shared/models';
import { CountryService, ReportService, MomentService } from '../../../shared/services';
import { localStorageName, PAYMENT_DATE_FORMAT } from '../../../shared/constants';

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
        this.showLoader();
        const toMonth = this.momentService.getMonthToday();
        const fromMonth = this.momentService.addMonths( toMonth, 1 - this.numberOfLatestPayments, this.momentService.defaultMonthFormat );
        this.reportService.getPayments( fromMonth, toMonth ).subscribe(
            ( reports: Payment[] ) => {
                this.payments = reports.filter( item => item.paidAmount > 0 ).reverse();
                this.hideLoader();
            });
    }
}
