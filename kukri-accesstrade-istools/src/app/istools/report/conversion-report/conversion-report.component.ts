import { Component, OnInit } from '@angular/core';
import {
    localStorageName,
    defaultPeriodForDailyReport,
    periodBase,
    apiParamValueSeparator,
    fixedExportHeaders,
    periodExportLocalizationNames,
    conversionStatusNames,
    deviceTypeNames,
    dailyReportMaxDays,
    defalutPublisherAgency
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
    GoogleChartsService,
    CategoryService,
    PublisherAgencyService
} from '../../../shared/services';
import {
    ConversionReportConditions,
    ConversionReport,
    Item,
    ItemGroup,
    Checkbox
} from '../../../shared/models';
import {
    DateBasedReportComponent
} from '../date-based-report.component';
import { CheckboxFilterPipe, ItemValuesPipe } from '../../../shared/pipes';
@Component({
    selector: 'app-conversion-report',
    templateUrl: './conversion-report.component.html'
})
export class ConversionReportComponent extends DateBasedReportComponent {
    conversionReports: ConversionReport[];
    conditions: ConversionReportConditions;
    periodBase = periodBase;
    conversionStatusNames = conversionStatusNames;
    deviceTypeNames = deviceTypeNames;

    selectedConversionIndex: string = '';
    currentPageSize: number = 10;
    currentPage: number = 1;
    currentPageData:ConversionReport[];
    totalItems: number = 0;
    firstText: string = 'First';
    lastText: string = 'Last';
    indexPrefix: string = 'indexPrefix';
    exportHeaders = fixedExportHeaders;

    conversionStatuses: Checkbox[] = [];
    deviceTypes: Checkbox[] = [];

    hasPublisherAgencyChildren: boolean = false;
    publisherAgencyForSelector: Item[] = [];
    selectedPublisherAgency : Item;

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
            protected googleChartsService: GoogleChartsService,
            protected categoryService: CategoryService,
            protected publisherAgencyService: PublisherAgencyService) {
        super( dateRangePickerService, momentService, localizationService, fileService,
                merchantAccountService, publisherAccountService, campaignService,
                siteService, reportService, googleChartsService, categoryService,
                checkboxService );
    }

    ngOnInit(): void {
        this.initConditions();
        this.initDateRangePicker( this.getConditions().fromDate, this.getConditions().toDate, dailyReportMaxDays );

        this.conversionStatuses = this.checkboxService.initCheckboxesAllChecked( this.conversionStatus );
        this.deviceTypes = this.checkboxService.initCheckboxesAllChecked( this.deviceType );

        this.loadPublisherAgency();
    }

    initConditions(): void {
        let fromDate: string = this.momentService.formatDate( this.momentService.getMomentStartDateOfThisMonth() );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new ConversionReportConditions( fromDate, toDate );

        this.conditions.publisherAgencyId = Number( defalutPublisherAgency.value );
        this.selectedPublisherAgency = defalutPublisherAgency;
    }

    showReport(): void {
        this.isLoading = true;
        this.isFailed = false;

        let selectedStatuses: Checkbox[] = this.checkboxFilterPipe.transform( this.conversionStatuses );
        let selectedDeviceTypes: Checkbox[] = this.checkboxFilterPipe.transform( this.deviceTypes );

        let selectedMerchants: string = this.itemValuesPipe.transform( this.selectedMerchantNames, apiParamValueSeparator );
        let selectedPublishers: string = this.itemValuesPipe.transform( this.selectedPublisherNames, apiParamValueSeparator );
        let selectedCampaigns: string = this.itemValuesPipe.transform( this.selectedCampaignNames, apiParamValueSeparator );
        let selectedSites: string = this.itemValuesPipe.transform( this.selectedSiteNames, apiParamValueSeparator );

        this.reportService.getConversionReport(this.conditions, selectedStatuses, selectedMerchants, selectedPublishers,
                selectedCampaigns, selectedSites, selectedDeviceTypes).subscribe(
            (conversionReports: ConversionReport[]) => {
                this.conversionReports = conversionReports;
                this.totalItems = this.conversionReports.length;
                this.setPage(1);
                this.isLoading = false;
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

    setTablePageSize( size: number ): void {
        this.currentPageSize = size;
        this.setPage(1);
    }

    setPage( pageNo: number ): void {
        this.currentPage = pageNo;
        this.setCurrentPageData();
    }

    setCurrentPageData(): void {
        let endPoint: number = this.currentPage * this.currentPageSize;
        this.currentPageData = this.conversionReports.slice( endPoint - this.currentPageSize, endPoint );
    }

    pageChanged( event: any ): void {
        this.setPage( event.currentPage );
    }

    exportConversionReportDataToCSV(): void {
        this.addAllParametersNameToHeader(this.conversionReports);
        let dataWithFlattenedParameters: { [index: number]: Object } = this.flattenParametersOf(this.conversionReports);
        let dataForExport: { [index: number]: Object } = this.addHeadersToExportData(dataWithFlattenedParameters, this.exportHeaders);

        let periodFrom = this.getConditions().fromDate;
        let periodTo = this.getConditions().toDate;
        let fileName = `ConversionReport_${periodFrom}-${periodTo}`;

        this.fileService.downloadCSVFile(dataForExport, fileName);
    }

    addAllParametersNameToHeader(conversionReport: ConversionReport[]): void {
        for (let index in conversionReport) {
            for (let parameterIndex in conversionReport[index]['parameters']) {
              let parameterItem: Item = conversionReport[index]['parameters'][parameterIndex];
              let isParameterNameNotInExportHeadersYet: boolean = true;
                for (let currentHeaderName in this.exportHeaders) {
                    if (this.exportHeaders[currentHeaderName] == parameterItem.name) {
                        isParameterNameNotInExportHeadersYet = false;
                        break;
                    }
                }
                if(isParameterNameNotInExportHeadersYet){
                    this.exportHeaders[parameterItem.name] = parameterItem.name;
                }
            }
        }
    }

    flattenParametersOf(conversionReportWithFlattenedParameters: ConversionReport[]): { [index: number]: Object } {
        let flattenedParameters: { [index: number]: Object } = [];
        let currentIndex: number = 0;
        for (let conversionReportItem in conversionReportWithFlattenedParameters) {
            let flattenedConversionReportItem: Object = Object();
            for (let columnName in conversionReportWithFlattenedParameters[conversionReportItem]) {
                if (conversionReportWithFlattenedParameters[conversionReportItem][columnName] instanceof Object) {
                    for (let index in conversionReportWithFlattenedParameters[conversionReportItem][columnName]) {
                        if (conversionReportWithFlattenedParameters[conversionReportItem][columnName][index].name) {
                            flattenedConversionReportItem[conversionReportWithFlattenedParameters[conversionReportItem][columnName][index].name]
                                = conversionReportWithFlattenedParameters[conversionReportItem][columnName][index].value
                                    ? conversionReportWithFlattenedParameters[conversionReportItem][columnName][index].value: '-empty-parameter-';
                        } else {
                            flattenedConversionReportItem[columnName] = conversionReportWithFlattenedParameters[conversionReportItem][columnName];
                        }
                    }
                } else {
                    flattenedConversionReportItem[columnName] = this.convertReportItem(conversionReportWithFlattenedParameters[conversionReportItem], columnName);
                }
            }
            flattenedParameters[currentIndex++] = flattenedConversionReportItem;
        }
        return flattenedParameters;
    }

    convertReportItem(reportRow: Object, columnName: string): any {
        let convertedItem: any;
        if (columnName == 'status') {
            convertedItem = conversionStatusNames[reportRow[columnName]];
        } else if (columnName == 'deviceType') {
            convertedItem = deviceTypeNames[reportRow[columnName]];
        } else {
            convertedItem = reportRow[columnName];
        }
        return convertedItem;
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
    }

    getConditions(): ConversionReportConditions {
        return this.conditions;
    }

    loadPublisherAgency(): void {
        this.publisherAgencyService.getPublisherAgency()
            .subscribe(( publisherAgencies: Item[] ) => {
                this.publisherAgencyForSelector.push(defalutPublisherAgency);
                for (let publisherAgency of publisherAgencies) {
                    this.publisherAgencyForSelector.push(
                            new Item(publisherAgency.name, publisherAgency.value));
                }
                this.isLoading = false;
        }, error => { 
            this.isFailed = true;
            this.isLoading = false;
        });
    }

    onPublisherAgencyChanged( selectedPublisherAgency: Item ) {
        this.selectedPublisherAgency = selectedPublisherAgency;
        if ( selectedPublisherAgency != null ) {
            this.conditions.publisherAgencyId = Number( selectedPublisherAgency.value );
        } else {
            this.conditions.publisherAgencyId = Number( defalutPublisherAgency.value );
        }
    }
}
