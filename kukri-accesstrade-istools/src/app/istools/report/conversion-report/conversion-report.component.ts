import { Component, OnInit } from '@angular/core';
import {
    localStorageName,
    defaultPeriodForDailyReport,
    periodBase,
    apiParamValueSeparator
} from '../../../shared/constants';
import {
    DateRangePickerService,
    MomentService,
    LocalizationService,
    FileService,
    CheckboxService,
    MerchantAccountService,
    PublisherAccountService,
    MerchantCampaignService,
    PublisherSiteService,
    ReportService
} from '../../../shared/services';
import {
    ConversionReportConditions,
    ConversionReport,
    Item,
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

    selectedConversionIndex: string = "";
    currentPageSize: number = 10;
    currentPage: number = 1;
    currentPageData:ConversionReport[];
    totalItems: number = 0;
    firstText: string = 'First';
    lastText: string = 'Last';
    indexPrefix: string = 'indexPrefix';

    conversionStatuses: Checkbox[] = [];
    deviceTypes: Checkbox[] = [];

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
            protected merchantCampaignService: MerchantCampaignService,
            protected publisherSiteService: PublisherSiteService,
            protected reportService: ReportService) {
        super( dateRangePickerService, momentService, localizationService, fileService, merchantAccountService, publisherAccountService, merchantCampaignService, publisherSiteService );
    }

    ngOnInit() {
        this.initConditions();
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );

        this.conversionStatuses = this.checkboxService.initCheckboxes( this.conversionStatus );
        this.deviceTypes = this.checkboxService.initCheckboxes( this.deviceType );
    }

    initConditions() {
        let fromDate: string = this.momentService.getDateDaysBefore( defaultPeriodForDailyReport );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new ConversionReportConditions( fromDate, toDate );
    }

    showReport() {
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

    toggleConversion( targetConversionIndex: string ) {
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

    public setPage( pageNo: number ): void {
        this.currentPage = pageNo;
        this.setCurrentPageData();
    };

    setCurrentPageData() {
        let endPoint: number = this.currentPage * this.currentPageSize;
        this.currentPageData = null;
        this.currentPageData = this.conversionReports.slice( endPoint - this.currentPageSize, endPoint );
    }

    public pageChanged( event: any ): void {
        this.setPage( event.currentPage );
    };
}
