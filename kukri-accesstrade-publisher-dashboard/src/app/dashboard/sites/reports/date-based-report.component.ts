import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { DateRangePickerDirective } from 'angular2-daterangepicker';
import { Campaign, ItemGroup, Item } from '../../../shared/models';
import { googleChartsLineChart, googleChartsTable, conversionStatus, deviceType, deviceTypes, googleChartsChartColumn, googleChartsChartTooltipColumn } from '../../../shared/constants';
import { CreativeService, SiteService, GoogleChartsService, DateRangePickerService, MomentService } from '../../../shared/services';

export class DateBasedReportComponent {

    // Date range pickers
    dateRangePicker: any;
    compareDateRangePicker: any;

    // Radio buttons
    conversionStatus = conversionStatus;
    deviceTypes = deviceTypes;

    // Autocomplete inputs
    campaignsForSelector: ItemGroup[] = [];
    hasCampaignChildren: boolean = false;
    selectedCampaign: Item;
    creativesForSelector: ItemGroup[] = [];
    hasCreativeChildren: boolean = false;
    selectedCreative: Item;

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

    // Others
    conditions: any;
    isInDateRangeComparison: boolean;
    isLoading: boolean;
    isFailed: boolean;

    constructor(
        private googleChartsService: GoogleChartsService,
        private dateRangePickerService: DateRangePickerService,
        protected momentService: MomentService,
        protected creativeService: CreativeService,
        protected siteService: SiteService ) {
    }

    saveConditions( localStorageName: string ) {
        localStorage.setItem( localStorageName, JSON.stringify( this.conditions ) );
    }

    loadConditions( localStorageName: string ) {
        let conditions: any = JSON.parse( localStorage.getItem( localStorageName ) );
        if ( !conditions ) {
            return;
        }

        this.conditions = conditions;

        if ( this.conditions.selectedCampaignId && Number( this.conditions.selectedCampaignId ) != 0 ) {
            this.selectedCampaign = new Item( this.conditions.selectedCampaignName, this.conditions.selectedCampaignId );
        }

        if ( this.conditions.selectedCreativeId && Number( this.conditions.selectedCreativeId ) != 0 ) {
            this.selectedCreative = new Item( this.conditions.selectedCreativeName, this.conditions.selectedCreativeId );
        }
    }

    initDateRangePickers( fromDate: string, toDate: string ) {
        this.dateRangePicker = this.dateRangePickerService.generateOptions( fromDate, toDate );
        this.compareDateRangePicker = this.dateRangePicker;
    }

    onDateRangeSelected( momentRange: any ) {
        this.conditions.fromDate = this.momentService.formatDate( momentRange.start );
        this.conditions.toDate = this.momentService.formatDate( momentRange.end );
    }

    onCompareDateRangeSelected( momentRange: any ) {
        this.conditions.compareFromDate = this.momentService.formatDate( momentRange.start );
        this.conditions.compareToDate = this.momentService.formatDate( momentRange.end );
    }

    reloadCreatives( selectedCampaign: Item ) {
        this.selectedCampaign = selectedCampaign;

        if ( selectedCampaign && selectedCampaign.value ) {
            this.isLoading = true;
            this.conditions.selectedCampaignId = selectedCampaign.value.toString();
            this.conditions.selectedCampaignName = selectedCampaign.name;

            this.creativeService.listCreativeSummaries( this.siteService.getCurrentSiteId(), Number( this.conditions.selectedCampaignId ) ).subscribe(
                ( creatives: ItemGroup[] ) => {
                    this.creativesForSelector = creatives;
                    this.isLoading = false;
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            );
        } else {
            this.conditions.selectedCampaignId = null;
            this.conditions.selectedCampaignName = null;
            this.creativesForSelector = [];
            this.onCreativeChanged( null );
        }
    }

    onCreativeChanged( selectedCreative: Item ) {
        this.selectedCreative = selectedCreative;

        if ( selectedCreative && selectedCreative.value ) {
            this.conditions.selectedCreativeId = selectedCreative.value.toString();
            this.conditions.selectedCreativeName = selectedCreative.name;
        } else {
            this.conditions.selectedCreativeId = null;
            this.conditions.selectedCreativeName = null;
        }
    }

    onComparisonChartSeriesChanged( selectedChartComparisonSeriesName: string ) {
        this.comparisonChartSeriesName = selectedChartComparisonSeriesName;
        this.drawChart();
    }

    onChartSeriesChanged( selectedChartSeriesName: string ) {
        this.chartSeriesName = selectedChartSeriesName;

        if ( this.conditions.isDateRangeComparison ) {
            this.comparisonChartSeriesName = selectedChartSeriesName;
        }

        this.drawChart();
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

    drawChart() {
        let columnIndex: number = this.reportColumnNameEnum[this.chartSeriesName];
        let comparisonColumnIndex: number = this.reportColumnNameEnum[this.comparisonChartSeriesName];
        let isColumnPercentageType: boolean = this.percentageTypeReportColumns.indexOf( columnIndex ) >= 0;
        let isComparisonColumnPercentageType: boolean = this.percentageTypeReportColumns.indexOf( comparisonColumnIndex ) >= 0;

        let data: any[][] = this.generateChartData(
            this.report,
            this.comparisonReport,
            this.chartMajorAxis,
            this.chartSeriesName,
            this.comparisonChartSeriesName,
            isColumnPercentageType,
            isComparisonColumnPercentageType );

        let options: any = this.generateChartOptions(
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

    generateChartData(
        report: any[],
        comparisonReport: any[],
        chartMajorAxis: string,
        chartSeriesName: string,
        comparisonChartSeriesName: string,
        isColumnPercentageType: boolean,
        isComparisonColumnPercentageType: boolean ) {
        let data: any[][] = this.googleChartsService.jsonArraysToComparisonDataTable(
            report,
            comparisonReport,
            chartMajorAxis,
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

    generateChartOptions(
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
}