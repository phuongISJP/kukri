import { Component} from '@angular/core';
import {
    apiParamValueSeparator,
    conversionStatus,
    conversionStatusNames,
    dailyReportMaxDays,
    deviceTypeNames,
    fixedExportHeaderLabels,
    fixedExportHeaders
} from '../../../shared/constants';
import {
    CampaignService,
    CategoryService,
    CheckboxService,
    CountryService,
    DateRangePickerService,
    FileService,
    GoogleChartsService,
    LocalizationService,
    MerchantAccountService,
    MomentService,
    PublisherAccountService,
    PublisherAgencyService,
    ReportService,
    SiteService,
    EmailService,
    PermissionService
} from '../../../shared/services';
import {
    Checkbox,
    ConversionReportConditions,
    ConversionReportItem,
    PendingForMerchantPaymentConfiguration
} from '../../../shared/models';
import { DateBasedReportComponent } from '../date-based-report.component';
import { CheckboxFilterPipe, ItemValuesPipe } from '../../../shared/pipes';
import { debounceTime, distinctUntilChanged, filter, tap } from "rxjs/operators";

@Component( {
    selector: 'app-conversion-report',
    templateUrl: './conversion-report.component.html',
    styleUrls: [ './conversion-report.component.css' ]
})
export class ConversionReportComponent extends DateBasedReportComponent<ConversionReportItem, ConversionReportConditions>{

    selectedConversionIndex: string = '';
    currentPageSize: number = 10;
    currentPage: number = 1;
    currentPageData: ConversionReportItem[];
    totalItems: number = 0;
    firstText: string = 'First';
    lastText: string = 'Last';
    indexPrefix: string = 'indexPrefix';
    deviceTypeNames = deviceTypeNames;
    deviceTypes: Checkbox[] = [];
    email: string;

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
        protected publisherAgencyService: PublisherAgencyService,
        protected countryService: CountryService,
        protected emailService: EmailService,
        protected permissionService: PermissionService
    ) {
        super( dateRangePickerService, momentService, localizationService, fileService,
            merchantAccountService, publisherAccountService, campaignService,
            siteService, reportService, googleChartsService, categoryService,
            checkboxService, publisherAgencyService, countryService, emailService,
            permissionService );
    }

    ngOnInit(): void {
        this.getActiveCountriesAndSetDefaultSelectedCountryCode();
        this.enablePublisherType();
        this.initConditions();
        this.initDateRangePicker( this.getConditions().fromDate, this.getConditions().toDate, dailyReportMaxDays );
        this.deviceTypes = this.checkboxService.initCheckboxesAllChecked( this.deviceType );
        this.loadPublisherAgency();
        this.selectedPublisherAgency = this.defaultItem;
        this.initConversionStatuses();

        this.publisherKeyword$.pipe(
            filter( keyword => keyword && keyword.length > 0 ),
            debounceTime( this.dueTime ),
            distinctUntilChanged(),
            tap( () => this.publisherNameLoading = true ),
        ).subscribe( keyword => this.loadPublishers( keyword ) );

        this.siteKeyword$.pipe(
            filter( keyword => keyword && keyword.length > 0 ),
            debounceTime( this.dueTime ),
            distinctUntilChanged(),
            tap( () => this.siteLoading = true ),
        ).subscribe( keyword => this.loadSites( keyword ) );

        this.merchantKeyword$.pipe(
            filter( keyword => keyword && keyword.length > 0 ),
            debounceTime( this.dueTime ),
            distinctUntilChanged(),
            tap( () => this.merchantNameLoading = true ),
        ).subscribe( keyword => this.loadMerchants( keyword ) );

        this.campaignKeyword$.pipe(
            filter( keyword => keyword && keyword.length > 0 ),
            debounceTime( this.dueTime ),
            distinctUntilChanged(),
            tap( () => this.campaignLoading = true ),
        ).subscribe( keyword => this.loadCampaigns( keyword ) );
    }

    initConditions(): void {
        let fromDate: string = this.momentService.formatDate( this.momentService.getMomentStartDateOfThisMonth() );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new ConversionReportConditions( fromDate, toDate );
    }

    showReport(): void {
        this.isFailed = false;
        this.prepareReportConditions();
        this.loadReportItems( this.reportService.getConversionReport( this.conditions, this.findZoneId() ), this.doNext );
    }

    toggleConversion( targetConversionIndex: string ): void {
        if ( this.selectedConversionIndex != targetConversionIndex ) {
            this.selectedConversionIndex = targetConversionIndex;
        } else {
            this.selectedConversionIndex = '';
        }
    }

    setTablePageSize( size: number ): void {
        this.currentPageSize = size;
        this.setPage( 1 );
    }

    setPage( pageNo: number ): void {
        this.currentPage = pageNo;
        this.setCurrentPageData();
    }

    setCurrentPageData(): void {
        let endPoint: number = this.currentPage * this.currentPageSize;
        this.currentPageData = this.reportItems.slice( endPoint - this.currentPageSize, endPoint );
    }

    pageChanged( event: any ): void {
        this.setPage( event.currentPage );
    }

    exportConversionReportDataToCSV(): void {
        const dataWithFlattenedParameters: Object[] = this.flattenParametersOf( this.reportItems );
        const [exportHeaders, exportHeaderLabels] = this.addAllParametersNameToHeader( this.reportItems );
        const dataForExport: Object[] = this.addHeadersToExportData( dataWithFlattenedParameters, exportHeaders, exportHeaderLabels );
        const periodFrom = this.getConditions().fromDate;
        const periodTo = this.getConditions().toDate;
        const fileName = `ConversionReport_${periodFrom}-${periodTo}`;
        this.fileService.downloadCSVFile( dataForExport, fileName );
    }

    addAllParametersNameToHeader( conversionReport: ConversionReportItem[] ): any[] {
        const exportHeaders = Object.assign( {}, fixedExportHeaders );
        const exportHeaderLabels = [].concat( fixedExportHeaderLabels );
        conversionReport.forEach( r => r.parameters.forEach( p => {
            const parameterName = p.name;
            if ( !exportHeaders[parameterName] ) {
                exportHeaderLabels.push( parameterName );
                exportHeaders[parameterName] = parameterName;
            }
        }) );
        return [exportHeaders, exportHeaderLabels];
    }

    flattenParametersOf( conversionReportWithFlattenedParameters: ConversionReportItem[] ): Object[] {
        return conversionReportWithFlattenedParameters.map( conversionReportItem => {
            const flattenedConversionReportItem: Object = Object();
            Object.keys( conversionReportItem ).forEach( key => {
                const conversionReportItemAttribute = conversionReportItem[key];
                if ( conversionReportItemAttribute instanceof Object ) {
                    Object.keys( conversionReportItemAttribute ).forEach( attributeKey => {
                        const attributeValue = conversionReportItemAttribute[attributeKey];
                        if ( attributeValue.name ) {
                            flattenedConversionReportItem[attributeValue.name] = attributeValue.value ? attributeValue.value : '-empty-parameter-';
                        } else {
                            flattenedConversionReportItem[key] = conversionReportItemAttribute;
                        }
                    });
                } else {
                    flattenedConversionReportItem[key] = this.convertReportItem( conversionReportItem, key );
                }
            });
            return flattenedConversionReportItem;
        });
    }

    convertReportItem( reportRow: Object, columnName: string ): any {
        let convertedItem: any;
        if ( columnName == 'status' ) {
            convertedItem = conversionStatusNames[reportRow[columnName]];
        } else if ( columnName == 'deviceType' ) {
            convertedItem = deviceTypeNames[reportRow[columnName]];
        } else {
            convertedItem = reportRow[columnName];
        }
        return convertedItem;
    }

    addHeadersToExportData( flattenedData: Object[], exportHeaders: { [key: string]: string }, exportHeaderLabels: string[] ): Object[] {
        const exportData = flattenedData.map( item => exportHeaderLabels.map( label => {
            const key = exportHeaders[label];
            return item[key] != null ? item[key] : ' -- ';
        }) );
        return [].concat( [exportHeaderLabels] ).concat( exportData );
    }

    getConditions(): ConversionReportConditions {
        return this.conditions;
    }

    doNext = () => {
        this.totalItems = this.reportItems.length;
        this.setPage( 1 );
    };

    downloadReport(): void {
        this.prepareReportConditions();
        this.showDownloadConfirmationPopup( this.getConditions() );
    }

    resetReportData(): void {
        this.currentPageData = [];
    }

    prepareReportConditions() {
        this.conditions.selectedCountryCode = this.selectedCountryCode;
        this.conditions.selectedStatuses = this.checkboxFilterPipe.transform( this.conversionStatuses );
        this.conditions.selectedDeviceTypes = this.checkboxFilterPipe.transform( this.deviceTypes );
        this.conditions.selectedMerchants = this.itemValuesPipe.transform( this.selectedMerchantNames, apiParamValueSeparator );
        this.conditions.selectedPublishers = this.itemValuesPipe.transform( this.selectedPublisherNames, apiParamValueSeparator );
        this.conditions.selectedCampaigns = this.itemValuesPipe.transform( this.selectedCampaignNames, apiParamValueSeparator );
        this.conditions.selectedSites = this.itemValuesPipe.transform( this.selectedSiteNames, apiParamValueSeparator );
    }

    setConversionStatuses() {
        const statuses = Object.assign([],this.conversionStatus);
        this.countriesHasPendingForMerchantPayment.forEach((item: PendingForMerchantPaymentConfiguration) => {
            if (item.countryCode == this.selectedCountryCode && item.hasPendingMerchantPayment) {
                statuses.push(conversionStatus.pendingForMerchantPayment);
            }
        });
        this.conversionStatuses = this.checkboxService.initCheckboxesAllChecked(statuses);
    }
}
