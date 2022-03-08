import { Component } from '@angular/core';
import {
    CampaignReport,
    CampaignReportConditions,
    GoogleTableOptions
} from '../../../../shared/models';
import {
    googleChartsBarChart,
    reportColumnType,
    reportColumnName,
    campaignReportChartSeriesNames,
    reportChartSeriesByConfirmationDate,
    localStorageName,
    defaultPeriodForDailyReport,
    exportFileLocalizationNames,
    campaignReportTableColumnNames,
    campaignReportTableColumnNamesByConfirmationDate,
    periodBase
} from '../../../../shared/constants';
import {
    ReportService,
    CampaignService,
    CreativeService,
    SiteService,
    GoogleChartsService,
    DateRangePickerService,
    MomentService,
    LocalizationService,
    FileService,
    CountryService,
    PublisherAccountService
} from '../../../../shared/services';
import { DateBasedReportComponent } from '../date-based-report.component';
import { TranslateService } from '@ngx-translate/core';
import { DeviceDetectorService } from 'ngx-device-detector';

@Component( {
    templateUrl: 'campaign-report.component.html'
})

export class CampaignReportComponent extends DateBasedReportComponent {
    conditions: CampaignReportConditions;
    periodBase = periodBase;
    // Google charts table
    report: CampaignReport[];
    tableOptions: GoogleTableOptions;

    // Google charts chart
    chartMajorAxis: string;
    chartSeriesName: string;
    chartSeriesNames: string[];
    chartOptions: any;
    barNumberOption: any = googleChartsBarChart.barNumberOption;
    isFullChartShown: boolean = false;
    currentTablePageSize: number;
    exportFileLocalizationNames = exportFileLocalizationNames;
    campaignReportTableColumnNames: string[] = [];
    numberOfCharsToBeDisplayed: number = 17;
    maxCharsCanBeDisplayed: number = 20;
    constructor(
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        private translate: TranslateService,
        private deviceDetectorService: DeviceDetectorService,
        protected googleChartsService: GoogleChartsService,
        protected reportService: ReportService,
        protected localizationService: LocalizationService,
        protected fileService: FileService,
        protected countryService: CountryService,
        protected publisherAccountServcie: PublisherAccountService ) {
        super( creativeService, siteService, campaignService, dateRangePickerService, momentService, googleChartsService, reportService, localizationService, fileService, countryService, publisherAccountServcie );

        this.chartMajorAxis = reportColumnName[reportColumnName.campaignDisplayedName];
        this.chartSeriesName = reportColumnName[reportColumnName.conversions];
    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.campaignReport );
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );
        this.loadCampaigns();
        this.updateReportTableAndChartOnLanguageChange();
        this.loadZoneId();
    }

    initConditions() {
        let fromDate: string = this.momentService.getDateDaysBefore( defaultPeriodForDailyReport );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new CampaignReportConditions( fromDate, toDate );
        this.isSearchingConditionExpanded = !this.deviceDetectorService.isMobile();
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

    showReport() {
        this.isLoading = true;
        if ( this.conditions.selectedPeriodBase == this.periodBase.conversionDate ) {
            this.campaignReportTableColumnNames = campaignReportTableColumnNames;
            this.chartSeriesNames = campaignReportChartSeriesNames;
        } else {
            this.campaignReportTableColumnNames = campaignReportTableColumnNamesByConfirmationDate;
            this.chartSeriesNames = reportChartSeriesByConfirmationDate;
            this.chartSeriesName = reportColumnName[reportColumnName.conversions];
        }
        this.reportService.getCampaignReport( this.siteService.getCurrentSiteId(), this.conditions , this.zoneId).subscribe(
            ( campaignReports: CampaignReport[] ) => {
                this.report = campaignReports;
                this.setCampaignNamesForReport( this.report );
                this.saveConditions( localStorageName.campaignReport );
                if ( !this.report || this.report.length == 0 ) {
                    this.isLoading = false;
                    return;
                }

                this.drawTable();
                this.drawBarChart();
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    drawTable() {
        this.tableOptions = this.googleChartsService.getTableOptions( this.report, this.campaignReportTableColumnNames );
        this.currentTablePageSize = this.tableOptions.options.pageSize;
    }

    setTablePageSize(size: number): void {
        this.tableOptions.options.pageSize = size;
        this.drawTable();
    }

    drawBarChart() {
        let isColumnPercentageType: boolean = reportColumnType.percentage.indexOf( this.chartSeriesName ) >= 0;

        let maxBarNumber = Math.min( googleChartsBarChart.defaultBarNumber, this.report.length );
        if ( this.isFullChartShown ) {
            maxBarNumber = this.report.length;
        }
        this.report.forEach( campaign =>
            campaign.campaignDisplayedName = campaign.campaignName.length > this.maxCharsCanBeDisplayed ?
                                    campaign.campaignName.substring( 0, this.numberOfCharsToBeDisplayed ) + '...' :
                                    campaign.campaignName );
        this.chartOptions = this.googleChartsService.getBarChartOptions( this.report, this.chartMajorAxis, this.chartSeriesName, isColumnPercentageType, maxBarNumber );
    }

    private setCampaignNamesForReport(campaignReports: CampaignReport[]) {
        if ( !campaignReports ) {
            return;
        }

        for ( let i = 0; i < campaignReports.length; i++ ) {
            if ( !campaignReports[i].campaignName || campaignReports[i].campaignName.length == 0 ) {
                campaignReports[i].campaignName = campaignReports[i].campaignId.toString();
            }
        }
    }

    updateReportTableAndChartOnLanguageChange(){
        this.translate.onLangChange.subscribe(() => {
            if(this.tableOptions){
                this.drawTable();
                this.drawBarChart();
            }
        });
    }

    changePendingStatusToAll() {
        if ( this.conditions.selectedConversionStatus == this.conversionStatus.pending ) {
            this.conditions.selectedConversionStatus = this.conversionStatus.all;
        }
    }
}