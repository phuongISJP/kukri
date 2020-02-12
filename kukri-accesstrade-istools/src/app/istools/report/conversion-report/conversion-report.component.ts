import { Component } from '@angular/core';
import {
    apiParamValueSeparator,
    conversionStatusNames,
    dailyReportMaxDays,
    deviceTypeNames,
    fixedExportHeaderLabels,
    fixedExportHeaders,
    periodBase,
    localStorageName,
    resendAccountSettingPage,
    notSelectedItem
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
    EmailService
} from '../../../shared/services';
import {
    Checkbox,
    ConversionReport,
    ConversionReportConditions,
    ConversionReportItem,
    PopupConfiguration
} from '../../../shared/models';
import { DateBasedReportComponent } from '../date-based-report.component';
import { CheckboxFilterPipe, ItemValuesPipe } from '../../../shared/pipes';
import { BaseReport } from '../../../shared/models';

@Component( {
    selector: 'app-conversion-report',
    templateUrl: './conversion-report.component.html'
})
export class ConversionReportComponent extends DateBasedReportComponent<ConversionReportItem, ConversionReportConditions> {
	conversionReports: ConversionReportItem[];
    downloadConfirmationPopupConfiguration: PopupConfiguration;
    downloadInformationPopupConfiguration: PopupConfiguration;
    downloadFailPopupConfiguration: PopupConfiguration;
    emailUpdatePopupConfiguration: PopupConfiguration;
    selectedConversionIndex: string = '';
    currentPageSize: number = 10;
    currentPage: number = 1;
    currentPageData: ConversionReportItem[];
    totalItems: number = 0;
    firstText: string = 'First';
    lastText: string = 'Last';
    indexPrefix: string = 'indexPrefix';

    deviceTypes: Checkbox[] = [];

    readonly isDirectDownload: boolean = true;
    isShowDownloadConfirmationPopup: boolean = false;
    isShowDownloadInformationPopup: boolean = false;
    isShowDownloadFailPopup: boolean = false;
    isShowEmailUpdatePopup: boolean = false;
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
        protected emailService: EmailService) {
        super( dateRangePickerService, momentService, localizationService, fileService,
            merchantAccountService, publisherAccountService, campaignService,
            siteService, reportService, googleChartsService, categoryService,
            checkboxService, publisherAgencyService, countryService);
    }

    ngOnInit(): void {
        this.getCountriesAndSetDefaultSelectedCountryCode();
        this.initConditions();
        this.initDateRangePicker( this.getConditions().fromDate, this.getConditions().toDate, dailyReportMaxDays );

        this.conversionStatuses = this.checkboxService.initCheckboxesAllChecked( this.conversionStatus );
        this.deviceTypes = this.checkboxService.initCheckboxesAllChecked( this.deviceType );

        this.loadPublisherAgency();
        this.selectedPublisherAgency = notSelectedItem;
        this.downloadConfirmationPopupConfiguration = new PopupConfiguration();
        this.downloadInformationPopupConfiguration = new PopupConfiguration();
        this.downloadFailPopupConfiguration = new PopupConfiguration();
        this.emailUpdatePopupConfiguration = new PopupConfiguration();
    }

    initConditions(): void {
        let fromDate: string = this.momentService.formatDate( this.momentService.getMomentStartDateOfThisMonth() );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new ConversionReportConditions( fromDate, toDate );
    }

    showReport( isDirectDownload: boolean = false ): void {

        this.isFailed = false;
        this.conditions.selectedCountryCode = this.selectedCountryCode;
        this.conditions.selectedStatuses = this.checkboxFilterPipe.transform( this.conversionStatuses );
        this.conditions.selectedDeviceTypes = this.checkboxFilterPipe.transform( this.deviceTypes );
        this.conditions.selectedMerchants = this.itemValuesPipe.transform( this.selectedMerchantNames, apiParamValueSeparator );
        this.conditions.selectedPublishers = this.itemValuesPipe.transform( this.selectedPublisherNames, apiParamValueSeparator );
        this.conditions.selectedCampaigns = this.itemValuesPipe.transform( this.selectedCampaignNames, apiParamValueSeparator );
        this.conditions.selectedSites = this.itemValuesPipe.transform( this.selectedSiteNames, apiParamValueSeparator );
        this.reportService.getConversionReport( this.conditions, this.findZoneId()).subscribe (
                ( conversionReport: ConversionReport ) => {
                    this.conversionReports = conversionReport.reportItems;
                    this.totalItems = this.conversionReports.length;
                    this.summary = conversionReport.summary;
                    this.currencyCode = conversionReport.currency;
                    this.isLoading = false;
                    isDirectDownload ? this.showDownloadConfirmationPopup() : this.setPage( 1 );
                },
                error => {
                    this.currentPageData = [];
                    this.processError( error );
                }
                );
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

    showDownloadConfirmationPopup() {
        console.log(this.emailService);
        this.emailService.findLoginStaffEmail().subscribe(
                ( email: string ) => {
                    if ( email ) {
                        this.email = email;
                        this.isShowDownloadConfirmationPopup = true;
                        this.setDownloadConfirmationPopupConfiguration(email);
                    }else{
                        this.setEmailUpdatePopupConfiguration();
                    }
                },
                error => {
                    this.currentPageData = [];
                    this.processError( error );
                }
            );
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

    setDownloadConfirmationPopupConfiguration(email: String) {
        this.downloadConfirmationPopupConfiguration.title = "Download";
        this.downloadConfirmationPopupConfiguration.message = "A download link will be sent to your email address "+ this.email +" when the report is ready";
        this.downloadConfirmationPopupConfiguration.actionCancellationButtonName = "Cancel";
        this.downloadConfirmationPopupConfiguration.actionConfirmationButtonName = "OK";
        this.downloadConfirmationPopupConfiguration.actionConfirmationButtonClass = 'text-center-xs buttons-xs w30-xs';
        this.downloadConfirmationPopupConfiguration.isActionConfirmationButtonLeft = false;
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

    confirmDownloadProcess( isConfirmed: boolean ) {
        if ( isConfirmed ) {
            this.isShowDownloadConfirmationPopup = false;
            const staffId = localStorage.getItem( localStorageName.accountId);
            this.reportService.sendConversionReportToSQSForDownloading(this.getConditions(), "CONVERSION",
                    staffId, this.findZoneId()).subscribe( 
                            success => {
                                this.setDownloadProcessInformationPopConfiguration();
                            },
                            ( error: Response ) => {
                                this.setDownloadFailPopupConfiguration(error);
                            }
                            );
        } else {
            this.isShowDownloadConfirmationPopup = false;
        }
    }

    setDownloadProcessInformationPopConfiguration( ) {
        this.isShowDownloadInformationPopup = true;
        this.downloadInformationPopupConfiguration.title = "Your request has been accepted!";
        this.downloadInformationPopupConfiguration.message = "It may take several minutes for the system to prepare the report.Please kindly wait for the email.Thank you";
        this.downloadInformationPopupConfiguration.actionConfirmationButtonName = "OK";
        this.downloadInformationPopupConfiguration.actionConfirmationButtonClass = 'btn';
    }

    setDownloadFailPopupConfiguration( error: any ) {
        this.isShowDownloadFailPopup = true;
        this.downloadFailPopupConfiguration.title = "Sorry!Your request failed";
        this.downloadFailPopupConfiguration.message = "Error code:"+ error.status;
        this.downloadFailPopupConfiguration.actionConfirmationButtonName = "OK";
        this.downloadFailPopupConfiguration.actionConfirmationButtonClass = 'btn';
    }

    setEmailUpdatePopupConfiguration( ) {
        this.isShowEmailUpdatePopup = true;
        this.emailUpdatePopupConfiguration.message = "An available email request is required to download the report.Please" + `<a href=` + resendAccountSettingPage + `>update your email address</a>`
            + "and try again.";
         this.emailUpdatePopupConfiguration.actionConfirmationButtonName = "OK";
         this.emailUpdatePopupConfiguration.actionConfirmationButtonClass = 'btn';
    }

    pressOkButtonOfDownloadInformationPopup() {
        this.isShowDownloadInformationPopup = false;
        const staffId = localStorage.getItem( localStorageName.accountId);
    }
    
    pressOkButtonOfEmailUpdatePopup() {
        this.isShowEmailUpdatePopup = false;
        this.isShowDownloadInformationPopup = false;
    }

    pressOkButtonOfDownloadFailPopup() {
        this.isShowDownloadFailPopup = false;
=======

    doNext = (isDirectDownload: boolean) => {
        this.totalItems = this.reportItems.length;
        isDirectDownload ? this.exportConversionReportDataToCSV() : this.setPage( 1 );
    }

    resetReportData(): void{
        this.currentPageData = [];
>>>>>>> develop
    }
}
