import { Component, OnInit } from '@angular/core';
import {
    periodBase,
    conversionStatusNames,
    exportFileLocalizationNames,
    campaignReportTableColumnNamesByConversionDate,
    campaignReportTableColumnNamesByConfirmationDate,
    monthlyReportMaxDays
} from '../../../shared/constants';
import {
    DateRangePickerService,
    MomentService,
    LocalizationService,
    FileService,
    CheckboxService,
    MerchantAccountService,
    PublisherAccountService,
    CampaignService,
    SiteService,
    ReportService,
    GoogleChartsService
} from '../../../shared/services';
import {
    CampaignReportConditions,
    CampaignReport,
    CampaignReportItem,
    Item,
    ItemGroup,
    Checkbox,
    GoogleTableOptions
} from '../../../shared/models';
import {
    DateBasedReportComponent
} from '../date-based-report.component';
import { CheckboxFilterPipe, ItemValuesPipe } from '../../../shared/pipes';
@Component({
    selector: 'app-campaign-report',
    templateUrl: './campaign-report.component.html'
})
export class CampaignReportComponent extends DateBasedReportComponent {
    conditions: CampaignReportConditions;
    periodBase = periodBase;
    conversionStatusNames = conversionStatusNames;

    // Google charts table
    campaignReports: CampaignReportItem[];
    summary: CampaignReportItem;
    tableOptions: GoogleTableOptions;

    selectedConversionIndex: string = '';
    currentPageSize: number;
    campaignReportTableColumnNames: string[] = [];

    conversionStatuses: Checkbox[] = [];

    constructor(
            dateRangePickerService: DateRangePickerService,
            momentService: MomentService,
            protected localizationService: LocalizationService,
            protected fileService: FileService,
            protected checkboxService: CheckboxService,
            protected checkboxFilterPipe: CheckboxFilterPipe,
            protected itemValuesPipe: ItemValuesPipe,
            protected merchantAccountService: MerchantAccountService,
            protected publisherAccountService: PublisherAccountService,
            protected campaignService: CampaignService,
            protected siteService: SiteService,
            protected reportService: ReportService,
            protected googleChartsService: GoogleChartsService) {
        super( dateRangePickerService, momentService, localizationService, fileService,
                merchantAccountService, publisherAccountService, campaignService,
                siteService, reportService, googleChartsService );
    }

    ngOnInit(): void {
        this.initConditions();
        this.initDateRangePicker( this.getConditions().fromDate, this.getConditions().toDate, monthlyReportMaxDays );

        this.conversionStatuses = this.checkboxService.initCheckboxes( this.conversionStatus );
    }

    initConditions(): void {
        let fromDate: string = this.momentService.formatDate( this.momentService.getMomentStartDateOfThisMonth() );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new CampaignReportConditions( fromDate, toDate );
    }

    getConditions(): CampaignReportConditions {
        return this.conditions;
    }

    showReport(): void {
        this.isLoading = true;
        this.isFailed = false;

        let selectedStatuses: Checkbox[] = this.checkboxFilterPipe.transform( this.conversionStatuses );

        if ( this.conditions.selectedPeriodBase == this.periodBase.conversionDate ) {
            this.campaignReportTableColumnNames = campaignReportTableColumnNamesByConversionDate;
        } else {
            this.campaignReportTableColumnNames = campaignReportTableColumnNamesByConfirmationDate;
        }

        this.reportService.getCampaignReport(this.conditions, selectedStatuses).subscribe(
            (campaignReport: CampaignReport) => {
                this.campaignReports = campaignReport.campaignReports;
                this.summary = campaignReport.summary;
                this.isLoading = false;

                this.drawTable();
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    exportCampaignReportToCSV() : void {
        let campaignReportItemsAndSummary: CampaignReportItem[] = this.campaignReports;
        this.summary.campaignId = 'TOTAL:';
        campaignReportItemsAndSummary.push(this.summary);
        this.exportTableToCSV(campaignReportItemsAndSummary, this.campaignReportTableColumnNames,
                this.conditions.fromDate, this.conditions.toDate, exportFileLocalizationNames.campaignReport);
    }

    toggleConversion( targetConversionIndex: string ): void {
        if (this.selectedConversionIndex != targetConversionIndex) {
            this.selectedConversionIndex = targetConversionIndex;
        } else {
            this.selectedConversionIndex = '';
        }
    }

    drawTable(): void {
        this.tableOptions = this.googleChartsService.getTableOptions( this.campaignReports, this.campaignReportTableColumnNames );
        this.tableOptions.options['frozenColumns'] = 2;
        this.currentPageSize = this.tableOptions.options.pageSize;
    }

    setTablePageSize( size: number ): void {
        this.tableOptions.options.pageSize = size;
        this.drawTable();
    }
}