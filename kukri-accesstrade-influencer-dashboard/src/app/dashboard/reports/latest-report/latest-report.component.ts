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
    rewardReports: RewardReport[] = [];
    countryCode: string;
    zoneId: string;
    readonly numberOfLatestPayments = 4;
    readonly paymentDateFormat: string = PAYMENT_DATE_FORMAT;
    payments: Payment[] = [];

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
                this.hideLoader();            }
        );
    }

    loadData() {
        this.showLoader();        
        this.countryService.getZoneId().subscribe(
            ( zoneId: string ) => {
                this.zoneId = zoneId;
                this.loadReportData( zoneId );
            }
        )
    }
    
    loadPayments(): void {
        this.showLoader();
        const currentMonth = this.momentService.getMonthToday();
        const fourMonthsAgo = this.momentService.addMonths( currentMonth, -3, this.momentService.defaultMonthFormat );
        this.reportService.getPayments( fourMonthsAgo, currentMonth ).subscribe(
            ( reports: Payment[] ) => {
                this.payments = reports.filter( item => item.paidAmount > 0 );
                this.payments = this.getLatestPayments();
                this.hideLoader();
            });
    }

    getLatestPayments() {
        return this.payments.slice( -this.numberOfLatestPayments ).reverse();
    }
}
