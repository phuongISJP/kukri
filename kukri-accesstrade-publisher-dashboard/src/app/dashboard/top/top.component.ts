import { Component } from '@angular/core';

import { SummaryReports, Campaign } from "../../shared/models";
import { ReportService, CampaignService } from '../../shared/services';
import { summaryReportDecimalFormat, summaryReportPercentageFormat } from '../../shared/constants';

@Component( {
    templateUrl: 'top.component.html'
})

export class TopComponent {
    isLoading: boolean;
    isFailed: boolean;
    summaryReports: SummaryReports;
    summaryReportDecimalFormat: string = summaryReportDecimalFormat;
    summaryReportPercentageFormat: string = summaryReportPercentageFormat;
    promotedCampaigns: Campaign[];

    constructor( private reportService: ReportService, private campaignService: CampaignService ) { }

    ngOnInit() {
        this.isLoading = true;

        this.campaignService.getPromotedCampaigns()
            .flatMap(( promotedCampaigns: Campaign[] ) => {
                this.promotedCampaigns = promotedCampaigns;
                return this.reportService.getSummaryReport();
            })
            .subscribe(( summaryReports: SummaryReports ) => {
                this.summaryReports = summaryReports;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    getSymbolOfNumber( num: number ): string {
        return num >= 0 ? '+' : '-';
    }
}