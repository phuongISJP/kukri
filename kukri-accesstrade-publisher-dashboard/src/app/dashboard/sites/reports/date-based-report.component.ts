import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseReportComponent } from './base-report.component';
import { DateRangePickerDirective } from 'angular2-daterangepicker';
import { Campaign, ItemGroup, Item } from '../../../shared/models';
import { googleChartsLineChart, googleChartsBarChart, googleChartsTable, conversionStatus, deviceType, deviceTypes, googleChartsChartColumn, googleChartsChartTooltipColumn } from '../../../shared/constants';
import { CreativeService, SiteService, CampaignService, GoogleChartsService, DateRangePickerService, MomentService } from '../../../shared/services';

export class DateBasedReportComponent extends BaseReportComponent {

    // Date range pickers
    dateRangePicker: any;
    compareDateRangePicker: any;

    // Goolge charts table
    report: any[];
    comparisonReport: any[];
    tableColumnNames: string[];
    tableOptions: any;
    percentageTypeReportColumns: number[];
    dateTypeReportColumns: number[];

    // Goolge charts chart
    chartMajorAxis: string;
    chartSeriesName: string;
    comparisonChartSeriesName: string;
    chartSeriesNames: string[];
    chartOptions: any;
    reportColumnNameEnum: any;
    defaultRowNumber: number = googleChartsBarChart.defaultBarNumber;
    maxRowNumber: number = googleChartsBarChart.defaultBarNumber;
    rowNumberOptionNames: any = googleChartsBarChart.rowNumberOptions;
    rowNumberOptionName: string = googleChartsBarChart.rowNumberOptions.top;
 
    // Others
    isInDateRangeComparison: boolean;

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
        this.compareDateRangePicker = this.dateRangePickerService.generateOptions( compareFromDate, compareToDate );
    }

    onDateRangeSelected( momentRange: any ) {
        this.conditions.fromDate = this.momentService.formatDate( momentRange.start );
        this.conditions.toDate = this.momentService.formatDate( momentRange.end );
    }

    onCompareDateRangeSelected( momentRange: any ) {
        this.conditions.compareFromDate = this.momentService.formatDate( momentRange.start );
        this.conditions.compareToDate = this.momentService.formatDate( momentRange.end );
    }

    onComparisonChartSeriesChanged( selectedChartComparisonSeriesName: string ) {
        this.comparisonChartSeriesName = selectedChartComparisonSeriesName;
        this.drawComparisonChart();
    }

    onChartSeriesChanged( selectedChartSeriesName: string ) {
        this.chartSeriesName = selectedChartSeriesName;

        if ( this.conditions.isDateRangeComparison ) {
            this.comparisonChartSeriesName = selectedChartSeriesName;
        }

        this.drawComparisonChart();
    }
    
    onBarChartMaxRowNumberChanged( maxRowNumber: number, optionName: string ) {
        this.maxRowNumber = maxRowNumber;
        this.rowNumberOptionName = optionName;
        
        this.drawBarChart();
    }

    drawTable() {
        let data: any[][] = this.googleChartsService.jsonArrayToDataTable( this.report, this.tableColumnNames );
        this.googleChartsService.formatToDate( data, this.dateTypeReportColumns );
        this.googleChartsService.formatToPercentageForTable( data, this.percentageTypeReportColumns );

        data.unshift( this.tableColumnNames );

        this.tableOptions = {
            chartType: googleChartsTable.chartType,
            dataTable: data,
            options: googleChartsTable.options
        };
    }

    drawComparisonChart() {
        let columnIndex: number = this.reportColumnNameEnum[this.chartSeriesName];
        let comparisonColumnIndex: number = this.reportColumnNameEnum[this.comparisonChartSeriesName];
        let isColumnPercentageType: boolean = this.percentageTypeReportColumns.indexOf( columnIndex ) >= 0;
        let isComparisonColumnPercentageType: boolean = this.percentageTypeReportColumns.indexOf( comparisonColumnIndex ) >= 0;

        let data: any[][] = this.generateComparisonChartData(
            this.report,
            this.comparisonReport,
            this.chartMajorAxis,
            this.chartSeriesName,
            this.comparisonChartSeriesName,
            isColumnPercentageType,
            isComparisonColumnPercentageType );

        let options: any = this.generateComparisonChartOptions(
            data,
            this.conditions.fromDate,
            this.conditions.toDate,
            this.conditions.compareFromDate,
            this.conditions.compareToDate,
            this.chartSeriesName,
            this.comparisonChartSeriesName,
            this.conditions.isDateRangeComparison,
            isColumnPercentageType,
            isComparisonColumnPercentageType )

        data.unshift( [this.chartMajorAxis, this.chartSeriesName, googleChartsChartTooltipColumn, this.comparisonChartSeriesName, googleChartsChartTooltipColumn] );

        this.chartOptions = {
            chartType: googleChartsLineChart.chartType,
            dataTable: data,
            options: options
        };
    }

    generateComparisonChartData(
        report: any[],
        comparisonReport: any[],
        chartMajorAxis: string,
        chartSeriesName: string,
        comparisonChartSeriesName: string,
        isColumnPercentageType: boolean,
        isComparisonColumnPercentageType: boolean ) {
        let data: any[][] = this.googleChartsService.jsonArraysToDataTableForComparisonChart(
            report,
            comparisonReport,
            chartMajorAxis,
            this.momentService.longDateFormat,
            chartSeriesName,
            comparisonChartSeriesName,
            isColumnPercentageType,
            isComparisonColumnPercentageType );
        this.googleChartsService.formatToDate( data, [googleChartsChartColumn.majorColumn] );

        if ( isColumnPercentageType ) {
            this.googleChartsService.formatToPercentageForChart( data, [googleChartsChartColumn.column] );
        }
        if ( isComparisonColumnPercentageType ) {
            this.googleChartsService.formatToPercentageForChart( data, [googleChartsChartColumn.comparisonColumn] );
        }

        return data;
    }

    generateComparisonChartOptions(
        data: any[][],
        fromDate: string,
        toDate: string,
        compareFromDate: string,
        compareToDate: string,
        chartSeriesName: string,
        comparisonChartSeriesName: string,
        isDateRangeComparison: boolean,
        isColumnPercentageType: boolean,
        isComparisonColumnPercentageType: boolean ): any {
        let isTheSameSeries: boolean = isDateRangeComparison || chartSeriesName == comparisonChartSeriesName;
        let chartSeriesNameDisplay: string;
        let comparisonChartSeriesNameDisplay: string;

        if ( isDateRangeComparison ) {
            chartSeriesNameDisplay = this.momentService.generateDateRange( fromDate, toDate, this.momentService.mediumDateFormat );
            comparisonChartSeriesNameDisplay = this.momentService.generateDateRange( compareFromDate, compareToDate, this.momentService.mediumDateFormat );
        } else {
            chartSeriesNameDisplay = chartSeriesName;
            comparisonChartSeriesNameDisplay = comparisonChartSeriesName;
        }

        return this.googleChartsService.generateComparisonChartOptions(
            data,
            isColumnPercentageType,
            isComparisonColumnPercentageType,
            chartSeriesNameDisplay,
            comparisonChartSeriesNameDisplay,
            isTheSameSeries,
            isDateRangeComparison );
    }

    drawBarChart() {
        let columnIndex: number = this.reportColumnNameEnum[this.chartSeriesName];
        let isColumnPercentageType: boolean = this.percentageTypeReportColumns.indexOf( columnIndex ) >= 0;

        let data: any[][] = this.generateChartData(
            this.report,
            this.chartMajorAxis,
            this.chartSeriesName,
            isColumnPercentageType );
        this.googleChartsService.sortData( data, googleChartsChartColumn.column );
        let options: any = this.googleChartsService.generateBarChartOptions( this.maxRowNumber, isColumnPercentageType );
        
        data.unshift( [this.chartMajorAxis, this.chartSeriesName] );

        this.chartOptions = {
            chartType: googleChartsBarChart.chartType,
            dataTable: data.slice(0, this.maxRowNumber + 1),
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
            this.googleChartsService.formatToPercentageForChart( data, [googleChartsChartColumn.column] );
        }

        return data;
    }
}