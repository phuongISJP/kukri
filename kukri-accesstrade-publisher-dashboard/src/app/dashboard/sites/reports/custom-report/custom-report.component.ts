import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { DateRangePickerDirective } from 'angular2-daterangepicker';
import { CustomReports, CustomReport, Campaign, ItemGroup, Item, CustomReportConditions } from '../../../../shared/models';
import { googleChartsLineChart, googleChartsTable, customReportColumnName, customReportColumnType, conversionStatus, deviceType, localStorageName, dailyReportDefaultFromDateDaysBeforeToday, googleChartsChartColumn, googleChartsChartTooltipColumn } from '../../../../shared/constants';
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

    // Goolge charts chart
    chartMajorAxis: string = customReportColumnName[customReportColumnName.date];
    chartSerieName: string = customReportColumnName[customReportColumnName.conversions];
    comparisonChartSerieName: string = customReportColumnName[customReportColumnName.conversions];
    chartSeriesNames: string[];
    chartOptions: any;

    // Others
    conditions: CustomReportConditions;
    isInDateRangeComparison: boolean;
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

        if ( this.conditions.isDateRangeComparison ) {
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

    reloadCreatives( selectedCampaign: Item ) {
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

        this.reportService.getCustomReport( this.siteService.getCurrentSiteId(), this.conditions, this.conditions.isDateRangeComparison ).subscribe(
            ( customReports: CustomReports ) => {
                this.customReport = customReports.report;
                if ( !this.customReport || this.customReport.length == 0 ) {
                    this.isLoading = false;
                    return;
                }

                // Report data
                if ( this.conditions.isDateRangeComparison ) {
                    this.comparisonCustomReport = customReports.comparisonReport;
                } else {
                    this.comparisonCustomReport = customReports.report;
                }

                // Draw table
                this.tableColumnsNames = Object.getOwnPropertyNames( this.customReport[0] );
                this.drawTable();

                // Draw chart
                this.chartSeriesNames = Object.getOwnPropertyNames( this.customReport[0] );
                this.chartSeriesNames.splice( customReportColumnName.date, 1 );
                this.isInDateRangeComparison = this.conditions.isDateRangeComparison;
                this.drawChart();

                // Save conditions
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

        if ( this.conditions.isDateRangeComparison ) {
            this.comparisonChartSerieName = selectedChartSerieName;
        }

        this.drawChart();
    }

    drawTable() {

        // Data table rows
        let data: any[][] = this.googleChartsService.jsonArrayToDataTable( this.customReport, this.tableColumnsNames );
        this.googleChartsService.formatToDate( data, customReportColumnType.date );
        this.googleChartsService.formatToPercentageForTable( data, customReportColumnType.percentage );

        // Data table header
        data.unshift( this.tableColumnsNames );

        // Draw
        this.tableOptions = {
            chartType: googleChartsTable.chartType,
            dataTable: data,
            options: googleChartsTable.options
        };
    }

    drawChart() {

        // Init
        let chartSerieNameDisplay: string;
        let comparisonChartSerieNameDisplay: string;
        let isTheSameSerie: boolean = this.conditions.isDateRangeComparison || this.chartSerieName == this.comparisonChartSerieName;
        let columnIndex: number = customReportColumnName[this.chartSerieName];
        let comparisonColumnIndex: number = customReportColumnName[this.comparisonChartSerieName];
        let isColumnPercentageType: boolean = customReportColumnType.percentage.indexOf( columnIndex ) >= 0;
        let isComparisonColumnPercentageType: boolean = customReportColumnType.percentage.indexOf( comparisonColumnIndex ) >= 0;

        // Serie name
        if ( this.conditions.isDateRangeComparison ) {
            chartSerieNameDisplay = this.momentService.generateDateRange( this.conditions.fromDate, this.conditions.toDate, this.momentService.mediumDateFormat );
            comparisonChartSerieNameDisplay = this.momentService.generateDateRange( this.conditions.compareFromDate, this.conditions.compareToDate, this.momentService.mediumDateFormat );
        } else {
            chartSerieNameDisplay = this.chartSerieName;
            comparisonChartSerieNameDisplay = this.comparisonChartSerieName;
        }

        // Data table rows
        let data: any[][] = this.googleChartsService.jsonArraysToComparisonDataTable(
            this.customReport,
            this.comparisonCustomReport,
            this.chartMajorAxis,
            this.chartSerieName,
            this.comparisonChartSerieName,
            isColumnPercentageType,
            isComparisonColumnPercentageType );
        this.googleChartsService.formatToDate( data, [googleChartsChartColumn.majorColumn] );


        // Options        
        if ( isColumnPercentageType ) {
            this.googleChartsService.formatToPercentageForChart( data, [googleChartsChartColumn.column] );
        }
        if ( isComparisonColumnPercentageType ) {
            this.googleChartsService.formatToPercentageForChart( data, [googleChartsChartColumn.comparisonColumn] );
        }
        let options: any = this.googleChartsService.generateComparisonChartOptions(
            data,
            isColumnPercentageType,
            isComparisonColumnPercentageType,
            chartSerieNameDisplay,
            comparisonChartSerieNameDisplay,
            isTheSameSerie,
            this.conditions.isDateRangeComparison );

        // Data table header
        data.unshift( [this.chartMajorAxis, this.chartSerieName, googleChartsChartTooltipColumn, this.comparisonChartSerieName, googleChartsChartTooltipColumn] );

        // Draw
        this.chartOptions = {
            chartType: googleChartsLineChart.chartType,
            dataTable: data,
            options: options
        };
    }
}