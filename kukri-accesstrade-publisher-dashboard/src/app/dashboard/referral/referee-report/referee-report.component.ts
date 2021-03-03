import { Component } from '@angular/core';
import {
    exportFileLocalizationNames,
    defaultPeriodForDailyReport,
    dateLimit,
    localStorageName,
    periodBase,
    refereeReportTableColumnNames,
    refereeReportTableColumnNamesByConfirmationDate,
    reportMaxDate
} from '../../../shared/constants';

import {
    GoogleTableOptions,
    RefereeReport,
    RefereeReportDetails,
    RefereeReportConditions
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
    periodBase = periodBase;
    refereeRegistrationDateRangePicker: any;
    report: RefereeReport[];
    tableOptions: GoogleTableOptions;
    currentTablePageSize: number;
    exportFileLocalizationNames = exportFileLocalizationNames;
    refereeReportTableColumnNames: string[] = [];

    isLoading: boolean = false;

    totalClicksCount: number = 0;
    totalConversionsCount: number = 0;
    totalReward: number = 0;
    currencyCode: string = '';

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
    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.refereeReport );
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
        this.loadRunningCampaigns();
    }

    initRefereeRegistrationDateRangePicker( fromDate: string, toDate: string ) {
        this.refereeRegistrationDateRangePicker = this.dateRangePickerService.generateOptions( fromDate, toDate );
        this.refereeRegistrationDateRangePicker.options.dateLimit.days = dateLimit;
        this.refereeRegistrationDateRangePicker.options.maxDate = this.momentService.getMomentDate( reportMaxDate );
    }

    loadRunningCampaigns() {
        this.isLoading = true;
        this.campaignService.listRunningCampaignsName().subscribe(
            campaigns => {
                this.campaignsForSelector = campaigns;
                this.isLoading = false;
            },
            error => {
                this.isLoading = false;
            });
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
        this.reportService.getRefereeReport( this.conditions, this.zoneId ).subscribe(
            (refereeReportDetails: RefereeReportDetails) => {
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
                this.drawTable();
                this.isLoading = false;
            },
            error => {
                this.isLoading = false;
            });
    }

    drawTable() {
        this.tableOptions = this.googleChartsService.getTableOptions( this.report, this.refereeReportTableColumnNames );
        this.currentTablePageSize = this.tableOptions.options.pageSize;
    }

    setTablePageSize( size: number ): void {
        this.tableOptions.options.pageSize = size;
        this.drawTable();
    }

    updateReportTableAndChartOnLanguageChange(){
        this.translateService.onLangChange.subscribe(() => {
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

    resetSummaryData() {
        this.totalClicksCount = 0;
        this.totalConversionsCount = 0;
        this.totalReward = 0;
    }

    setIdToString(refereeReportItems: RefereeReport[]) {
        for (let refereeReportItem of refereeReportItems) {
            refereeReportItem.refereeId = refereeReportItem.refereeId.toString();
            refereeReportItem.refereeStatus = this.localizationService.localize( refereeReportItem.refereeStatus );
        }
    }
}
