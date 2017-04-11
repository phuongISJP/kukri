import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseReportComponent } from './base-report.component';
import { DateRangePickerDirective } from 'angular2-daterangepicker';
import { googleChartsBarChartColumn, googleChartsTable, googleChartsBarChart, conversionStatus } from '../../../shared/constants';
import { CreativeService, SiteService, CampaignService, GoogleChartsService, DateRangePickerService, MomentService } from '../../../shared/services';

export class BaseBarChartReportComponent extends BaseReportComponent {

    // Date range pickers
    dateRangePicker: any;

    // Goolge charts table
    report: any[];
    tableColumnNames: string[];
    tableOptions: any;
    percentageTypeReportColumns: number[];

    // Goolge charts chart
    chartMajorAxis: string;
    chartSeriesName: string;
    chartSeriesNames: string[];
    chartOptions: any;
    reportColumnNameEnum: any;
    defaultRowNumber: number = googleChartsBarChart.defaultBarNumber;
    rowNumberOptionNames: any = googleChartsBarChart.rowNumberOptions;
    isFullChartShown: boolean = false;

    constructor(
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        protected googleChartsService: GoogleChartsService ) {
        super( dateRangePickerService, momentService, creativeService, siteService, campaignService );
    }

    initDateRangePickers( fromDate: string, toDate: string, compareFromDate: string, compareToDate: string ) {
        this.dateRangePicker = this.dateRangePickerService.generateOptions( fromDate, toDate );
    }

    onDateRangeSelected( momentRange: any ) {
        this.conditions.fromDate = this.momentService.formatDate( momentRange.start );
        this.conditions.toDate = this.momentService.formatDate( momentRange.end );
    }
    
    onChartSeriesChanged( selectedChartSeriesName: string ) {
        this.chartSeriesName = selectedChartSeriesName;
        this.drawBarChart();
    }

    showFullChart() {
        this.isFullChartShown = true;
        this.drawBarChart();
    }
    
    showTopChart() {
        this.isFullChartShown = false;
        this.drawBarChart();
    }

    drawTable() {
        let data: any[][] = this.googleChartsService.jsonArrayToDataTable( this.report, this.tableColumnNames );
        this.googleChartsService.formatToPercentageForTable( data, this.percentageTypeReportColumns );

        data.unshift( this.tableColumnNames );

        this.tableOptions = {
            chartType: googleChartsTable.chartType,
            dataTable: data,
            options: googleChartsTable.options
        };
    }

    drawBarChart() {
        let columnIndex: number = this.reportColumnNameEnum[this.chartSeriesName];
        let isColumnPercentageType: boolean = this.percentageTypeReportColumns.indexOf( columnIndex ) >= 0;

        let data: any[][] = this.generateChartData(
            this.report,
            this.chartMajorAxis,
            this.chartSeriesName,
            isColumnPercentageType );
        
        let maxRowNumber = Math.min(this.defaultRowNumber, data.length);
        if (this.isFullChartShown) {
            maxRowNumber = data.length;
        }
        
        this.googleChartsService.sortDataDescending( data, googleChartsBarChartColumn.column );
        let options: any = this.googleChartsService.generateBarChartOptions( maxRowNumber, isColumnPercentageType );
        data.unshift( [this.chartMajorAxis, this.chartSeriesName] );

        this.chartOptions = {
            chartType: googleChartsBarChart.chartType,
            dataTable: data.slice( 0, maxRowNumber + 1 ),
            options: options
        };
    }

    generateChartData(
        report: any[],
        chartMajorAxis: string,
        chartSeriesName: string,
        isColumnPercentageType: boolean ) {
        let data: any[][] = this.googleChartsService.jsonArraysToDataTableForChart(
            report,
            chartMajorAxis,
            this.momentService.longDateFormat,
            chartSeriesName,
            isColumnPercentageType );

        if ( isColumnPercentageType ) {
            this.googleChartsService.formatToPercentageForChart( data, [googleChartsBarChartColumn.column] );
        }

        return data;
    }
}