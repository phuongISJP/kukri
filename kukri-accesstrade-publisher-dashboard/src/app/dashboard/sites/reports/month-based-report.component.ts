import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { DateRangePickerDirective } from 'angular2-daterangepicker';
import { BaseReportComponent } from './base-report.component';
import { Campaign, ItemGroup, Item } from '../../../shared/models';
import { googleChartsLineChart, googleChartsTable, conversionStatus, googleChartsChartColumn, googleChartsChartTooltipColumn } from '../../../shared/constants';
import { CreativeService, SiteService, CampaignService, GoogleChartsService, DateRangePickerService, MomentService } from '../../../shared/services';

export class MonthBasedReportComponent extends BaseReportComponent {

    // Month range pickers
    monthRangePicker: any;
    compareMonthRangePicker: any;

    // Goolge charts table
    report: any[];
    comparisonReport: any[];
    tableColumnNames: string[];
    tableOptions: any;
    percentageTypeReportColumns: number[];
    monthTypeReportColumns: number[];

    // Goolge charts chart
    chartMajorAxis: string;
    chartSeriesName: string;
    comparisonChartSeriesName: string;
    chartSeriesNames: string[];
    chartOptions: any;
    reportColumnNameEnum: any;

    // Others
    isInMonthRangeComparison: boolean;

    constructor(
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        protected googleChartsService: GoogleChartsService ) {
        super( dateRangePickerService, momentService, creativeService, siteService, campaignService );
    }

    initMonthRangePickers( fromMonth: string, toMonth: string, compareFromMonth: string, compareToMonth: string ) {
        this.monthRangePicker = this.dateRangePickerService.generateMonthRangePickerOptions( fromMonth, toMonth );
        this.compareMonthRangePicker = this.dateRangePickerService.generateMonthRangePickerOptions( compareFromMonth, compareToMonth );
    }

    onMonthRangeSelected( momentRange: any ) {
        this.conditions.fromMonth = this.momentService.formatMonth( momentRange.start );
        this.conditions.toMonth = this.momentService.formatMonth( momentRange.end );
    }

    onCompareMonthRangeSelected( momentRange: any ) {
        this.conditions.compareFromMonth = this.momentService.formatMonth( momentRange.start );
        this.conditions.compareToMonth = this.momentService.formatMonth( momentRange.end );
    }

    onComparisonChartSeriesChanged( selectedChartComparisonSeriesName: string ) {
        this.comparisonChartSeriesName = selectedChartComparisonSeriesName;
        this.drawComparisonChart();
    }

    onChartSeriesChanged( selectedChartSeriesName: string ) {
        this.chartSeriesName = selectedChartSeriesName;

        if ( this.conditions.isMonthRangeComparison ) {
            this.comparisonChartSeriesName = selectedChartSeriesName;
        }

        this.drawComparisonChart();
    }

    drawTable() {
        let data: any[][] = this.googleChartsService.jsonArrayToDataTable( this.report, this.tableColumnNames );
        this.googleChartsService.formatToMonth( data, this.monthTypeReportColumns );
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
            this.conditions.fromMonth,
            this.conditions.toMonth,
            this.conditions.compareFromMonth,
            this.conditions.compareToMonth,
            this.chartSeriesName,
            this.comparisonChartSeriesName,
            this.conditions.isMonthRangeComparison,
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
            this.momentService.longMonthFormat,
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
        fromMonth: string,
        toMonth: string,
        compareFromMonth: string,
        compareToMonth: string,
        chartSeriesName: string,
        comparisonChartSeriesName: string,
        isMonthRangeComparison: boolean,
        isColumnPercentageType: boolean,
        isComparisonColumnPercentageType: boolean ): any {
        let isTheSameSeries: boolean = isMonthRangeComparison || chartSeriesName == comparisonChartSeriesName;
        let chartSeriesNameDisplay: string;
        let comparisonChartSeriesNameDisplay: string;

        if ( isMonthRangeComparison ) {
            chartSeriesNameDisplay = this.momentService.generateDateRange( fromMonth, toMonth, this.momentService.longMonthFormat );
            comparisonChartSeriesNameDisplay = this.momentService.generateDateRange( compareFromMonth, compareToMonth, this.momentService.longMonthFormat );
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
            isMonthRangeComparison );
    }
}