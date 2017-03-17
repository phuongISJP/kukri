import { Component } from '@angular/core';
import { CustomReports } from '../../../../shared/models';
import { campaignTypes, googleChartsLineChart, googleChartsTable, reportColumnName } from '../../../../shared/constants';
import { ReportService, SiteService, GoogleChartsService } from '../../../../shared/services';
import { CheckboxFilterPipe } from '../../../../shared/pipes';

@Component( {
    templateUrl: 'custom-report.component.html'
})

export class CustomReportComponent {
    tableOptions: any;
    chartOptions: any;
    isLoading: boolean;
    isFailed: boolean;

    constructor( private reportService: ReportService, private googleChartsService: GoogleChartsService ) { }

    ngOnInit() {
        this.reportService.getCustomReport().subscribe(
            ( customReports: CustomReports ) => {
                let tableColumnsNames: string[] = Object.getOwnPropertyNames( customReports.report[0] );
                this.tableOptions = {
                    chartType: googleChartsTable.chartType,
                    dataTable: this.googleChartsService.jsonArrayToDataTable( customReports.report, tableColumnsNames ),
                    options: googleChartsTable.options
                };

                let chartColumnsNames: string[] = [reportColumnName.date, reportColumnName.clicks, reportColumnName.conversions];
                this.chartOptions = {
                    chartType: googleChartsLineChart.chartType,
                    dataTable: this.googleChartsService.jsonArrayToDataTable( customReports.report, chartColumnsNames ),
                    options: googleChartsLineChart.options
                };
                
                console.log(this.chartOptions.dataTable);

                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }
}