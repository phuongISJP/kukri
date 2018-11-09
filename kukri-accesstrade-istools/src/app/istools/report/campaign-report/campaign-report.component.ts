import { Component, OnInit } from '@angular/core';
import {
    localStorageName,
    /*defaultPeriodForDailyReport,*/
    periodBase,
    /*apiParamValueSeparator,*/
    fixedCampaignExportHeaders,
    /*periodExportLocalizationNames,*/
    conversionStatusNames,
    deviceTypeNames,
    reportTableColumnNamesByConversionDate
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
    campaignReports: CampaignReport[];
    tableOptions: GoogleTableOptions;

    selectedConversionIndex: string = '';
    currentPageSize: number;

    exportHeaders = fixedCampaignExportHeaders;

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
                siteService );
    }

    ngOnInit(): void {
        this.initConditions();
        this.initDateRangePicker( this.getConditions().fromDate, this.getConditions().toDate );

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
            this.campaignReportTableColumnNames = reportTableColumnNamesByConversionDate;
        }

        this.reportService.getCampaignReport(this.conditions, selectedStatuses).subscribe(
            (campaignReports: CampaignReport[]) => {
                this.campaignReports = campaignReports;
                this.isLoading = false;

                this.drawTable();
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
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
        this.currentPageSize = this.tableOptions.options.pageSize;
    }

    setTablePageSize( size: number ): void {
        this.tableOptions.options.pageSize = size;
        this.drawTable();
    }

    /*exportCampaignReportDataToCSV(): void {
        let dataWithFlattenedParameters: { [index: number]: Object } = this.flattenParametersOf(this.campaignReports);
        let dataForExport: { [index: number]: Object } = this.addHeadersToExportData(dataWithFlattenedParameters, this.exportHeaders);

        let periodFrom = this.getConditions().fromDate;
        let periodTo = this.getConditions().toDate;
        let fileName = `ConversionReport_${periodFrom}-${periodTo}`;

        this.fileService.downloadCSVFile(dataForExport, fileName);
    }

    flattenParametersOf(campaignReportWithFlattenedParameters: CampaignReport[]): { [index: number]: Object } {
        let flattenedParameters: { [index: number]: Object } = [];
        let currentIndex: number = 0;
        for (let conversionReportItem in campaignReportWithFlattenedParameters) {
            let flattenedConversionReportItem: Object = Object();
            for (let columnName in campaignReportWithFlattenedParameters[conversionReportItem]) {
                for (let index in campaignReportWithFlattenedParameters[conversionReportItem][columnName]) {
                    if (campaignReportWithFlattenedParameters[conversionReportItem][columnName][index].name) {
                        flattenedConversionReportItem[campaignReportWithFlattenedParameters[conversionReportItem][columnName][index].name]
                            = campaignReportWithFlattenedParameters[conversionReportItem][columnName][index].value
                                ? campaignReportWithFlattenedParameters[conversionReportItem][columnName][index].value: '-empty-parameter-';
                    } else {
                        flattenedConversionReportItem[columnName] = campaignReportWithFlattenedParameters[conversionReportItem][columnName];
                    }
                }
            }
            flattenedParameters[currentIndex++] = flattenedConversionReportItem;
        }
        return flattenedParameters;
    }

    addHeadersToExportData(flattenedData: { [index: number]: Object }, exportHeader: { [key: string]: string }): { [index: number]: Object } {
        let exportData: { [index: number]: Object } = [];
        let exportDataIndex: number = 1;
        exportData[0] = exportHeader;

        for (let flattenedDataIndex in flattenedData) {
            exportData[exportDataIndex] = [];
            for (let headerIndex in exportHeader) {
                exportData[exportDataIndex][headerIndex] = flattenedData[flattenedDataIndex][headerIndex] != null ? flattenedData[flattenedDataIndex][headerIndex] : ' -- ';
            }
            exportDataIndex++;
        }
        return exportData;
    }*/
}