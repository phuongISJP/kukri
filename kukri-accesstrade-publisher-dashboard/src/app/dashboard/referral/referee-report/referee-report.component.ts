import { Component } from '@angular/core';
import {
    exportFileLocalizationNames,
    defaultPeriodForDailyReport,
    dateLimit,
    localStorageName,
    periodBase,
    refereeReportTableColumnNames,
    refereeReportTableColumnNamesByConfirmationDate,
    reportMaxDate,
    performanceBy,
    campaignReportTableColumnNames,
    campaignReportChartSeriesNames,
    campaignReportTableColumnNamesByConfirmationDate,
    reportChartSeriesByConfirmationDate,
    reportColumnName,
    reportColumnType,
    googleChartsBarChart
} from '../../../shared/constants';

import {
    GoogleTableOptions,
    RefereeReport,
    RefereeReportDetails,
    RefereeReportConditions,
    CampaignReport,
    CampaignReportConditions
} from '../../../shared/models';

import {
    CampaignService,
    CountryService,
    CreativeService,
    DateRangePickerService,
    FileService,
    GoogleChartsService,
    LocalizationService,
    MomentService,
    ReportService,
    SiteService,
    PublisherAccountService
} from '../../../shared/services';

import { DateBasedReportComponent } from '../../sites/reports/date-based-report.component';

import { TranslateService } from '@ngx-translate/core';

@Component( {
    templateUrl: 'referee-report.component.html',
} )

export class RefereeReportComponent extends DateBasedReportComponent {
    conditions: RefereeReportConditions;
    campaignReportConditions: CampaignReportConditions;
    periodBase = periodBase;
    refereeRegistrationDateRangePicker: any;
    report: RefereeReport[];
    tableRefereeOptions: GoogleTableOptions;
    tableCampaignOptions: GoogleTableOptions;
    currentTablePageSize: number;
    exportFileLocalizationNames = exportFileLocalizationNames;
    refereeReportTableColumnNames: string[] = [];
    campaignReportTableColumnNames: string[] = [];
    chartSeriesNames: string[];
    chartSeriesName: string;
    campaignReport: CampaignReport[];
    isFullChartShown: boolean = false;
    chartOptions: any;
    maxCharsCanBeDisplayed: number = 20;
    numberOfCharsToBeDisplayed: number = 17;
    chartMajorAxis: string;
    barNumberOption: any = googleChartsBarChart.barNumberOption;

    performanceBy = performanceBy;

    isLoading: boolean = false;
    isRefereeReportShowing: boolean = false;

    totalClicksCount: number = 0;
    totalConversionsCount: number = 0;
    totalReward: number = 0;
    currencyCode: string = '';
    selectAllCampaigns: string = "0";

    constructor(
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        protected translateService: TranslateService,
        protected googleChartsService: GoogleChartsService,
        protected reportService: ReportService,
        protected localizationService: LocalizationService,
        protected fileService: FileService,
        protected countryService: CountryService,
        protected publisherAccountService: PublisherAccountService ) {
        super( creativeService, siteService, campaignService, dateRangePickerService, momentService, googleChartsService, reportService, localizationService, fileService, countryService );

        this.chartMajorAxis = reportColumnName[reportColumnName.campaignDisplayedName];
        this.chartSeriesName = reportColumnName[reportColumnName.conversions];
    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.refereeReport );
        this.conditions.selectedCampaignId = this.selectAllCampaigns;
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );
        this.initRefereeRegistrationDateRangePicker( this.conditions.refereeRegistrationFromDate, this.conditions.refereeRegistrationToDate );
        this.updateReportTableAndChartOnLanguageChange();
        this.loadZoneId();
        this.setCurrency();
    }

    initConditions() {
        let fromDate: string = this.momentService.getDateDaysBefore( defaultPeriodForDailyReport );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new RefereeReportConditions( fromDate, toDate );
    }

    initRefereeRegistrationDateRangePicker( fromDate: string, toDate: string ) {
        this.refereeRegistrationDateRangePicker = this.dateRangePickerService.generateOptions( fromDate, toDate );
        this.refereeRegistrationDateRangePicker.options.dateLimit.days = dateLimit;
        this.refereeRegistrationDateRangePicker.options.maxDate = this.momentService.getMomentDate( reportMaxDate );
    }

    setCurrency() {
        this.publisherAccountService.getCurrency().subscribe(
            ( currency: string ) => {
                this.currencyCode = currency;
            }
        );
    }

    setReportTableColumnNames() {
        if ( this.conditions.periodBase == this.periodBase.conversionDate ) {
            this.refereeReportTableColumnNames = refereeReportTableColumnNames;
        } else {
            this.refereeReportTableColumnNames = refereeReportTableColumnNamesByConfirmationDate;
        }
    }

    showReport() {
        this.isLoading = true;
        if ( this.conditions.performanceBy == performanceBy.referee ) {
            this.getRefereeReport();
            this.isRefereeReportShowing = true;
        } else {
            this.getCampaignReport();
            this.isRefereeReportShowing = false;
        }
    }

    getCampaignReport() {
        this.campaignReportConditions = new CampaignReportConditions( this.conditions.fromDate, this.conditions.toDate );
        this.campaignReportConditions.selectedPeriodBase = this.conditions.periodBase;
        if ( this.campaignReportConditions.selectedPeriodBase == this.periodBase.conversionDate ) {
            this.campaignReportTableColumnNames = campaignReportTableColumnNames;
            this.chartSeriesNames = campaignReportChartSeriesNames;
        } else {
            this.campaignReportTableColumnNames = campaignReportTableColumnNamesByConfirmationDate;
            this.chartSeriesNames = reportChartSeriesByConfirmationDate;
            this.chartSeriesName = reportColumnName[reportColumnName.conversions];
        }
        this.reportService.getCampaignReport( this.siteService.getCurrentSiteId(), this.campaignReportConditions, this.zoneId ).subscribe(
            ( campaignReports: CampaignReport[] ) => {
                this.campaignReport = campaignReports;
                this.setCampaignNamesForReport( this.campaignReport );
                this.saveConditions( localStorageName.refereeReport );
                if ( !this.campaignReport || this.campaignReport.length == 0 ) {
                    this.isLoading = false;
                    return;
                }
                this.drawCampaignTable();
                this.drawBarChart();

                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    getRefereeReport() {
        this.reportService.getRefereeReport( this.conditions, this.zoneId ).subscribe(
            ( refereeReportDetails: RefereeReportDetails ) => {
                this.report = refereeReportDetails.refereeReportItems;
                this.setIdToString( this.report );
                this.resetSummaryData();
                if ( !refereeReportDetails.refereeReportItems || refereeReportDetails.refereeReportItems.length > 0 ) {
                    this.totalClicksCount = refereeReportDetails.totalClicksCount;
                    this.totalConversionsCount = refereeReportDetails.totalConversionsCount;
                    this.totalReward = refereeReportDetails.totalReward;
                } else {
                    this.isLoading = false;
                    return;
                }

                this.saveConditions( localStorageName.refereeReport );
                this.setReportTableColumnNames();
                this.drawRefereeTable();
                this.isLoading = false;
            },
            error => {
                this.isLoading = false;
            } );
    }

    drawRefereeTable() {
        this.tableRefereeOptions = this.googleChartsService.getTableOptions( this.report, this.refereeReportTableColumnNames );
        this.currentTablePageSize = this.tableRefereeOptions.options.pageSize;
    }

    drawCampaignTable() {
        this.tableCampaignOptions = this.googleChartsService.getTableOptions( this.campaignReport, this.campaignReportTableColumnNames );
        this.currentTablePageSize = this.tableCampaignOptions.options.pageSize;
    }

    setRefereeTablePageSize( size: number ): void {
        this.tableRefereeOptions.options.pageSize = size;
        this.drawRefereeTable();
    }

    setCampaignTablePageSize( size: number ): void {
        this.tableCampaignOptions.options.pageSize = size;
        this.drawCampaignTable();
    }

    updateReportTableAndChartOnLanguageChange() {
        this.translateService.onLangChange.subscribe(() => {
            if ( this.tableRefereeOptions ) {
                this.drawRefereeTable();
            }
        } );
    }

    changePendingStatusToAll() {
        if ( this.conditions.selectedConversionStatus == this.conversionStatus.pending ) {
            this.conditions.selectedConversionStatus = this.conversionStatus.all;
        }
    }

    onRefereeRegistrationDateRangeSelected( momentRange: any ) {
        this.conditions.refereeRegistrationFromDate = this.momentService.formatDate( momentRange.start );
        this.conditions.refereeRegistrationToDate = this.momentService.formatDate( momentRange.end );
    }

    resetSummaryData() {
        this.totalClicksCount = 0;
        this.totalConversionsCount = 0;
        this.totalReward = 0;
    }

    setIdToString( refereeReportItems: RefereeReport[] ) {
        for ( let refereeReportItem of refereeReportItems ) {
            refereeReportItem.refereeId = refereeReportItem.refereeId.toString();
            refereeReportItem.refereeStatus = this.localizationService.localize( refereeReportItem.refereeStatus );
        }
    }

    drawBarChart() {
        let isColumnPercentageType: boolean = reportColumnType.percentage.indexOf( this.chartSeriesName ) >= 0;

        let maxBarNumber = Math.min( googleChartsBarChart.defaultBarNumber, this.campaignReport.length );
        if ( this.isFullChartShown ) {
            maxBarNumber = this.campaignReport.length;
        }
        this.campaignReport.forEach( campaign =>
            campaign.campaignDisplayedName = this.getCampaignDisplayedName( campaign ) );
        this.chartOptions = this.googleChartsService.getBarChartOptions( this.campaignReport, this.chartMajorAxis, this.chartSeriesName, isColumnPercentageType, maxBarNumber );
    }

    getCampaignDisplayedName( campaign: CampaignReport ): string {
        return campaign.campaignName.length > this.maxCharsCanBeDisplayed ?
            campaign.campaignName.substring( 0, this.numberOfCharsToBeDisplayed ) + '...' :
            campaign.campaignName;
    }

    showFullChart() {
        this.isFullChartShown = true;
        this.drawBarChart();
    }

    showTopChart() {
        this.isFullChartShown = false;
        this.drawBarChart();
    }

    onChartSeriesChanged( selectedChartSeriesName: string ) {
        this.chartSeriesName = selectedChartSeriesName;
        this.drawBarChart();
    }

    private setCampaignNamesForReport( campaignReports: CampaignReport[] ) {
        if ( !campaignReports ) {
            return;
        }

        for ( let i = 0; i < campaignReports.length; i++ ) {
            if ( !campaignReports[i].campaignName || campaignReports[i].campaignName.length == 0 ) {
                campaignReports[i].campaignName = campaignReports[i].campaignId.toString();
            }
        }
    }
}
