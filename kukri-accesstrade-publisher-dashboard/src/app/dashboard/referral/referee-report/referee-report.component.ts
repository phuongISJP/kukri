import { Component } from '@angular/core';
import {
    exportFileLocalizationNames,
    defaultPeriodForDailyReport,
    localStorageName,
    periodBase,
    refereeReportTableColumnNames,
    refereeReportTableColumnNamesByConfirmationDate
} from '../../../shared/constants';

import {
    RefereeReport,
    RefereeReportConditions,
    GoogleTableOptions
} from '../../../shared/models';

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
    CountryService
} from '../../../shared/services';

import { DateBasedReportComponent } from '../../sites/reports/date-based-report.component';

import { TranslateService } from '@ngx-translate/core';

@Component( {
    templateUrl: 'referee-report.component.html',
} )

export class RefereeReportComponent extends DateBasedReportComponent {
    conditions: RefereeReportConditions;
    periodBase = periodBase;
    refereeRegistrationDateRangePicker: any;
    report: RefereeReport[];
    tableOptions: GoogleTableOptions;

    isLoading: boolean = false;
    currentTablePageSize: number;
    exportFileLocalizationNames = exportFileLocalizationNames;
    refereeReportTableColumnNames: string[] = [];

    constructor(
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        private translate: TranslateService,
        protected googleChartsService: GoogleChartsService,
        protected reportService: ReportService,
        protected localizationService: LocalizationService,
        protected fileService: FileService,
        protected countryService: CountryService ) {
        super( creativeService, siteService, campaignService, dateRangePickerService, momentService, googleChartsService, reportService, localizationService, fileService, countryService );
    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.refereeReport );
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );
        this.initRefereeRegistrationDateRangePicker( this.conditions.refereeRegistrationFromDate, this.conditions.refereeRegistrationToDate );
        this.loadRunningCampaigns();
        this.updateReportTableAndChartOnLanguageChange();
        this.loadZoneId();
    }

    initConditions() {
        let fromDate: string = this.momentService.getDateDaysBefore( defaultPeriodForDailyReport );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new RefereeReportConditions( fromDate, toDate );
    }

    initRefereeRegistrationDateRangePicker( fromDate: string, toDate: string ) {
        this.refereeRegistrationDateRangePicker = this.dateRangePickerService.generateOptions( fromDate, toDate );
    }

    loadRunningCampaigns() {
        this.isLoading = true;
        this.campaignService.listRunningCampaignsName().subscribe(
            campaigns => {
                this.campaignsForSelector = campaigns;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    showReport() {
        this.isLoading = true;
        if ( this.conditions.selectedPeriodBase == this.periodBase.conversionDate ) {
            this.refereeReportTableColumnNames = refereeReportTableColumnNames;
        } else {
            this.refereeReportTableColumnNames = refereeReportTableColumnNamesByConfirmationDate;
        }
        this.reportService.getRefereeReport( this.conditions, this.zoneId ).subscribe(
            ( refereeReports: RefereeReport[] ) => {
                this.report = refereeReports;
                this.saveConditions( localStorageName.refereeReport );
                if ( !this.report || this.report.length == 0 ) {
                    this.isLoading = false;
                    return;
                }
                this.drawTable();
                this.isLoading = false;
            },
            error => {
console.log( 'report error!' );
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    drawTable() {
        this.tableOptions = this.googleChartsService.getTableOptions( this.report, this.refereeReportTableColumnNames );
        this.currentTablePageSize = this.tableOptions.options.pageSize;
    }

    setTablePageSize(size: number): void {
        this.tableOptions.options.pageSize = size;
        this.drawTable();
    }

    updateReportTableAndChartOnLanguageChange(){
        this.translate.onLangChange.subscribe(() => {
            if(this.tableOptions){
                this.drawTable();
            }
        });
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
}
