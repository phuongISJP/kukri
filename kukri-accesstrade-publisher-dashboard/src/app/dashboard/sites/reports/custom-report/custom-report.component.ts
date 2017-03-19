import { Component } from '@angular/core';
import { DateRangePickerDirective } from 'angular2-daterangepicker';
import * as moment from 'moment';
import { CustomReports, CustomReport, Campaign, ItemGroup, Item, CustomReportConditions } from '../../../../shared/models';
import { googleChartsLineChart, googleChartsTable, reportColumnName, conversionStatus, deviceType, dateRangeDays, dateFormatApi, localStorageName } from '../../../../shared/constants';
import { ReportService, CampaignService, CreativeService, SiteService, GoogleChartsService, DateRangePickerService, TimeService } from '../../../../shared/services';

@Component( {
    templateUrl: 'custom-report.component.html'
})

export class CustomReportComponent {

    // Date range pickers
    dateRangePicker: any;
    compareDateRangePicker: any;

    // Radio buttons
    conversionStatus = conversionStatus;
    deviceType = deviceType;

    // Autocomplete inputs
    campaignsForSelector: ItemGroup[] = [];
    hasCampaignChildren: boolean = false;
    selectedCampaign: Item;
    creativesForSelector: ItemGroup[] = [];
    hasCreativeChildren: boolean = false;
    selectedCreative: Item;

    // Goolge charts table
    customReport: CustomReport[];
    comparisonCustomReport: CustomReport[];
    tableColumnsNames: string[];
    tableOptions: any;

    // Goolge charts table
    chartMajorAxis: string = reportColumnName.date;
    chartSerie: string;
    comparisonChartSerie: string;
    chartOptions: any;

    conditions: CustomReportConditions;
    isInDateRangeComparison: boolean;
    isLoading: boolean;
    isFailed: boolean;

    constructor(
        private reportService: ReportService,
        private googleChartsService: GoogleChartsService,
        private dateRangePickerService: DateRangePickerService,
        private timeService: TimeService,
        private campaignService: CampaignService,
        private creativeService: CreativeService,
        private siteService: SiteService ) {
    }

    ngOnInit() {
        this.isLoading = true;

        let startDate = this.dateRangePickerService.generateDailyReportDefaultStartDate();
        let endDate = this.dateRangePickerService.generateDailyReportDefaultEndDate();
        this.initConditions( startDate, endDate );
        this.loadSavedConditions();
        this.initDateRangePicker();

        this.campaignService.listAffiliatedCampaigns( this.siteService.getCurrentSiteId() )
            .flatMap(( campaigns: Campaign[] ) => {
                for ( let i = 0; i < campaigns.length; i++ ) {
                    this.campaignsForSelector.push( new ItemGroup( campaigns[i].name, campaigns[i].id ) );
                }

                return this.creativeService.listCreativesSummaries( this.siteService.getCurrentSiteId(), Number( this.conditions.selectedCampaignId ) );
            })
            .subscribe(( creatives: ItemGroup[] ) => {
                this.creativesForSelector = creatives;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    initConditions( startDate: any, endDate: any ) {
        this.conditions = new CustomReportConditions();
        this.conditions.fromDate = startDate.format( dateFormatApi );
        this.conditions.toDate = endDate.format( dateFormatApi );
        this.conditions.compareFromDate = this.conditions.fromDate;
        this.conditions.compareToDate = this.conditions.toDate;
        this.conditions.selectedConversionStatus = conversionStatus.pending;
        this.conditions.selectedDeviceType = deviceType.all;
    }

    loadSavedConditions() {
        let conditions: CustomReportConditions = JSON.parse( localStorage.getItem( localStorageName.customReport ) );
        this.isInDateRangeComparison = conditions.compareFromDate && conditions.compareFromDate.length > 0 && conditions.compareToDate && conditions.compareToDate.length > 0;

        if ( !conditions ) {
            return;
        }
        this.conditions = conditions;

        if ( !this.conditions.selectedCampaignId || Number( this.conditions.selectedCampaignId ) == 0 ) {
            return;
        }
        this.selectedCampaign = new Item( this.conditions.selectedCampaignName, this.conditions.selectedCampaignId );

        if ( !this.conditions.selectedCreativeId || Number( this.conditions.selectedCreativeId ) == 0 ) {
            return;
        }
        this.selectedCreative = new Item( this.conditions.selectedCreativeName, this.conditions.selectedCreativeId );
    }

    initDateRangePicker() {
        this.dateRangePicker = {
            options: this.dateRangePickerService.generateDailyReportOptions( this.conditions.fromDate, this.conditions.toDate ),
            range: this.dateRangePickerService.generateRange( this.conditions.fromDate, this.conditions.toDate )
        }

        if ( this.isInDateRangeComparison ) {
            this.compareDateRangePicker = {
                options: this.dateRangePickerService.generateDailyReportOptions( this.conditions.compareFromDate, this.conditions.compareToDate ),
                range: this.dateRangePickerService.generateRange( this.conditions.compareFromDate, this.conditions.compareToDate )
            }
        } else {
            this.compareDateRangePicker = this.dateRangePicker;
        }
    }

    onDateRangeSelected( range: any ) {
        this.conditions.fromDate = range.start.format( dateFormatApi );
        this.conditions.toDate = range.end.format( dateFormatApi );
    }

    onCompareDateRangeSelected( range: any ) {
        this.conditions.compareFromDate = range.start.format( dateFormatApi );
        this.conditions.compareToDate = range.end.format( dateFormatApi );
    }

    onCampaignChanged( selectedCampaign: Item ) {
        this.selectedCampaign = selectedCampaign;

        if ( selectedCampaign && selectedCampaign.value ) {
            this.isLoading = true;
            this.conditions.selectedCampaignId = selectedCampaign.value.toString();
            this.conditions.selectedCampaignName = selectedCampaign.name;

            this.creativeService.listCreativesSummaries( this.siteService.getCurrentSiteId(), Number( this.conditions.selectedCampaignId ) ).subscribe(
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
            this.creativesForSelector = [];
        }
    }

    onCreativeChanged( selectedCreative: Item ) {
        this.selectedCreative = selectedCreative;
        this.conditions.selectedCreativeId = selectedCreative.value.toString();
        this.conditions.selectedCreativeName = selectedCreative.name;
    }

    report() {
        this.reportService.getCustomReport( this.siteService.getCurrentSiteId(), this.conditions ).subscribe(
            ( customReports: CustomReports ) => {
                this.customReport = customReports.report;
                this.tableColumnsNames = Object.getOwnPropertyNames( this.customReport[0] );
                this.chartSerie = reportColumnName.conversions
                this.isInDateRangeComparison = customReports.comparisonReport && customReports.comparisonReport.length > 0;
                if ( this.isInDateRangeComparison ) {
                    this.comparisonCustomReport = customReports.comparisonReport;
                    this.comparisonChartSerie = reportColumnName.conversions;
                } else {
                    this.comparisonCustomReport = customReports.report;
                    this.comparisonChartSerie = reportColumnName.clicks;
                }

                this.drawChart();
                this.drawTable();

                localStorage.setItem( localStorageName.customReport, JSON.stringify( this.conditions ) );
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    drawTable() {
        this.tableOptions = {
            chartType: googleChartsTable.chartType,
            dataTable: this.googleChartsService.jsonArrayToDataTable( this.customReport, this.tableColumnsNames ),
            options: googleChartsTable.options
        };
    }

    drawChart() {
        let chartOptions: any;

        if ( this.isInDateRangeComparison ) {
            chartOptions = this.googleChartsService.generateComparisonChartOptions(
                this.timeService.generateDateRange( this.conditions.fromDate, this.conditions.toDate ),
                this.timeService.generateDateRange( this.conditions.compareFromDate, this.conditions.compareToDate ) );
        } else {
            chartOptions = this.googleChartsService.generateComparisonChartOptions( this.chartSerie, this.comparisonChartSerie );
        }

        this.chartOptions = {
            chartType: googleChartsLineChart.chartType,
            dataTable: this.googleChartsService.jsonArraysToComparisonDataTable( this.customReport, this.comparisonCustomReport, this.chartMajorAxis, this.chartSerie, this.comparisonChartSerie ),
            options: chartOptions
        };
    }
}