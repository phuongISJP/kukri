import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { DateRangePickerDirective } from 'angular2-daterangepicker';
import { CustomReports, CustomReport, Campaign, ItemGroup, Item, CustomReportConditions } from '../../../../shared/models';
import { googleChartsLineChart, googleChartsTable, reportColumnName, conversionStatus, deviceType, localStorageName, dailyReportDefaultFromDateDaysBeforeToday } from '../../../../shared/constants';
import { ReportService, CampaignService, CreativeService, SiteService, GoogleChartsService, DateRangePickerService, MomentService } from '../../../../shared/services';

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
    chartMajorAxis: string = reportColumnName[reportColumnName.date];
    chartSerieName: string;
    comparisonChartSerieName: string;
    chartOptions: any;

    conditions: CustomReportConditions;
    isLoading: boolean;
    isFailed: boolean;

    constructor(
        private reportService: ReportService,
        private googleChartsService: GoogleChartsService,
        private dateRangePickerService: DateRangePickerService,
        private momentService: MomentService,
        private campaignService: CampaignService,
        private creativeService: CreativeService,
        private siteService: SiteService ) {
    }

    ngOnInit() {
        this.isLoading = true;

        let startDate: string = this.momentService.getDateToday();
        let endDate: string = this.momentService.getDateDaysBefore( dailyReportDefaultFromDateDaysBeforeToday );
        this.initConditions( startDate, endDate );
        this.loadSavedConditions();
        this.initDateRangePicker();

        this.campaignService.listAffiliatedCampaigns( this.siteService.getCurrentSiteId() )
            .flatMap(( campaigns: Campaign[] ) => {
                for ( let i = 0; i < campaigns.length; i++ ) {
                    this.campaignsForSelector.push( new ItemGroup( campaigns[i].name, campaigns[i].id ) );
                }

                let selectedCampaignId: number = Number( this.conditions.selectedCampaignId );
                if ( selectedCampaignId > 0 ) {
                    return this.creativeService.listCreativesSummaries( this.siteService.getCurrentSiteId(), selectedCampaignId );
                } else {
                    return Observable.of( undefined );
                }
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

    initConditions( fromDate: string, toDate: string ) {
        this.conditions = new CustomReportConditions();
        this.conditions.fromDate = fromDate;
        this.conditions.toDate = toDate;
        this.conditions.compareFromDate = fromDate;
        this.conditions.compareToDate = toDate;
        this.conditions.selectedConversionStatus = conversionStatus.pending;
        this.conditions.selectedDeviceType = deviceType.all;
    }

    loadSavedConditions() {
        let conditions: CustomReportConditions = JSON.parse( localStorage.getItem( localStorageName.customReport ) );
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
            range: this.momentService.generateDateRange( this.conditions.fromDate, this.conditions.toDate, this.momentService.longDateFormat )
        }

        if ( this.conditions.isInDateRangeComparison ) {
            this.compareDateRangePicker = {
                options: this.dateRangePickerService.generateDailyReportOptions( this.conditions.compareFromDate, this.conditions.compareToDate ),
                range: this.momentService.generateDateRange( this.conditions.compareFromDate, this.conditions.compareToDate, this.momentService.longDateFormat )
            }
        } else {
            this.compareDateRangePicker = this.dateRangePicker;
        }
    }

    onDateRangeSelected( momentRange: any ) {
        this.conditions.fromDate = this.momentService.formatDate( momentRange.start );
        this.conditions.toDate = this.momentService.formatDate( momentRange.end );
    }

    onCompareDateRangeSelected( momentRange: any ) {
        this.conditions.compareFromDate = this.momentService.formatDate( momentRange.start );
        this.conditions.compareToDate = this.momentService.formatDate( momentRange.end );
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

    report() {
        this.isLoading = true;

        this.reportService.getCustomReport( this.siteService.getCurrentSiteId(), this.conditions, this.conditions.isInDateRangeComparison ).subscribe(
            ( customReports: CustomReports ) => {
                this.customReport = customReports.report;
                this.tableColumnsNames = Object.getOwnPropertyNames( this.customReport[0] );
                this.chartSerieName = reportColumnName[reportColumnName.conversions];

                if ( this.conditions.isInDateRangeComparison ) {
                    this.comparisonCustomReport = customReports.comparisonReport;
                    this.comparisonChartSerieName = reportColumnName[reportColumnName.conversions];
                } else {
                    this.comparisonCustomReport = customReports.report;
                    this.comparisonChartSerieName = reportColumnName[reportColumnName.clicks];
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

    onComparisonChartSerieChanged( selectedChartComparisonSerieName: string ) {
        this.comparisonChartSerieName = selectedChartComparisonSerieName;
        this.drawChart();
    }

    onChartSerieChanged( selectedChartSerieName: string ) {
        this.chartSerieName = selectedChartSerieName;
        this.drawChart();
    }

    drawTable() {
        let data: any[][] = this.googleChartsService.jsonArrayToDataTable( this.customReport, this.tableColumnsNames );
        this.googleChartsService.formatToDate( data, reportColumnName.date );
        this.googleChartsService.formatToPercentage( data, reportColumnName.clickThroughRate );
        this.googleChartsService.formatToPercentage( data, reportColumnName.conversionRate );

        this.tableOptions = {
            chartType: googleChartsTable.chartType,
            dataTable: data,
            options: googleChartsTable.options
        };
    }

    drawChart() {
        let chartSerieName: string;
        let comparisonChartSerieName: string;
        let isTheSameSerie: boolean = this.conditions.isInDateRangeComparison || this.chartSerieName == this.comparisonChartSerieName;
        let data: any[][] = this.googleChartsService.jsonArraysToComparisonDataTable( this.customReport, this.comparisonCustomReport, this.chartMajorAxis, this.chartSerieName, this.comparisonChartSerieName );
        this.googleChartsService.formatToDate( data, reportColumnName.date );
        
        if ( this.conditions.isInDateRangeComparison ) {
            chartSerieName = this.momentService.generateDateRange( this.conditions.fromDate, this.conditions.toDate, this.momentService.mediumDateFormat );
            comparisonChartSerieName = this.momentService.generateDateRange( this.conditions.compareFromDate, this.conditions.compareToDate, this.momentService.mediumDateFormat );
        } else {
            chartSerieName = this.chartSerieName; 
            comparisonChartSerieName = this.comparisonChartSerieName;
        }
        
        this.chartOptions = {
            chartType: googleChartsLineChart.chartType,
            dataTable: data,
            options: this.googleChartsService.generateComparisonChartOptions(chartSerieName, comparisonChartSerieName, isTheSameSerie, this.conditions.isInDateRangeComparison)
        };
    }
}