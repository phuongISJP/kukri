import { Component } from '@angular/core';

import { SummaryReports } from "../../shared/models";
import { ReportService } from '../../shared/services';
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

    constructor( private reportService: ReportService ) { }

    ngOnInit() {
        this.isLoading = true;

        this.reportService.getSummaryReport().subscribe(
            ( summaryReports: SummaryReports ) => {
                this.summaryReports = summaryReports;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    getSymbolOfNumber( num: number ): string {
        return num >= 0 ? '+' : '-';
    }
}