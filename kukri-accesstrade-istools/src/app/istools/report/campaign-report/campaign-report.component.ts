import { Component } from '@angular/core';
import {
    apiParamValueSeparator,
    campaignReportTableColumnNamesByConfirmationDate,
    campaignReportTableColumnNamesByConversionDate,
    conversionStatusNames,
    exportFileLocalizationNames,
    maxOneYearPeriod,
    periodBase,
    localStorageName,
    resendAccountSettingPage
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
    CampaignReport,
    CampaignReportConditions,
    CampaignReportItem,
    Checkbox,
    GoogleTableOptions,
    PopupConfiguration
} from '../../../shared/models';
import { DateBasedReportComponent } from '../date-based-report.component';
import { CheckboxFilterPipe, ItemValuesPipe } from '../../../shared/pipes';

@Component( {
    selector: 'app-campaign-report',
    templateUrl: './campaign-report.component.html'
})
export class CampaignReportComponent extends DateBasedReportComponent {
    conditions: CampaignReportConditions;

    // Initialize by pre-defined constants.
    periodBase = periodBase;
    conversionStatusNames = conversionStatusNames;

    // Google charts table
    reportItems: CampaignReportItem[];
    summary: CampaignReportItem;
    tableOptions: GoogleTableOptions;

    downloadConfirmationPopupConfiguration: PopupConfiguration;
    downloadInformationPopupConfiguration: PopupConfiguration;
    downloadFailPopupConfiguration: PopupConfiguration;
    emailUpdatePopupConfiguration: PopupConfiguration;

    selectedConversionIndex: string = '';
    currentPageSize: number;
    campaignReportTableColumnNames: string[] = [];

    conversionStatuses: Checkbox[] = [];

    callExportCampaignReportToCSV = () => this.exportCampaignReportToCSV();
    callDrawTable = () => this.drawTable();
    callShowDownloadConfirmationPopup = () => this.showDownloadConfirmationPopup();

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
        protected merchantAccountService: MerchantAccountService,
        protected publisherAccountService: PublisherAccountService,
        protected campaignService: CampaignService,
        protected siteService: SiteService,
        protected reportService: ReportService,
        protected googleChartsService: GoogleChartsService,
        protected categoryService: CategoryService,
        protected publisherAgencyService: PublisherAgencyService,
        private itemValuesPipe: ItemValuesPipe,
        protected countryService: CountryService,
        protected emailService: EmailService) {
        super( dateRangePickerService, momentService, localizationService, fileService,
            merchantAccountService, publisherAccountService, campaignService,
            siteService, reportService, googleChartsService, categoryService,
            checkboxService, publisherAgencyService, countryService );
    }

    ngOnInit(): void {
        this.getCountriesAndSetDefaultSelectedCountryCode();
        this.initConditions();
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate, maxOneYearPeriod );
        this.conversionStatuses = this.checkboxService.initCheckboxes( this.conversionStatus );
        this.downloadConfirmationPopupConfiguration = new PopupConfiguration();
        this.downloadInformationPopupConfiguration = new PopupConfiguration();
        this.downloadFailPopupConfiguration = new PopupConfiguration();
        this.emailUpdatePopupConfiguration = new PopupConfiguration();
    }

    initConditions(): void {
        let fromDate: string = this.momentService.formatDate( this.momentService.getMomentStartDateOfThisMonth() );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new CampaignReportConditions( fromDate, toDate );
        this.loadNonEmptySiteTypes();
        this.loadCategories();
        this.loadCampaignTypes();
        this.loadCampaignStatuses();
    }
    
    downloadReport(): void {
        this.loadReport( this.callShowDownloadConfirmationPopup );
    }

    showReport(): void {
        this.loadReport( this.callDrawTable );
    }

    loadReport( doNext ): void {
        this.isFailed = false;

        this.conditions.selectedCountryCode = this.selectedCountryCode;
        this.conditions.selectedPublishers = this.itemValuesPipe.transform( this.selectedPublisherNames, apiParamValueSeparator );
        this.conditions.selectedSites = this.itemValuesPipe.transform( this.selectedSiteNames, apiParamValueSeparator );
        this.conditions.selectedSiteTypes = this.itemValuesPipe.transform( this.selectedSiteTypes, apiParamValueSeparator );
        this.conditions.selectedSiteCategories = this.itemValuesPipe.transform( this.selectedSiteCategories, apiParamValueSeparator );
        this.conditions.selectedMerchants = this.itemValuesPipe.transform( this.selectedMerchantNames, apiParamValueSeparator );
        this.conditions.selectedCampaigns = this.itemValuesPipe.transform( this.selectedCampaignNames, apiParamValueSeparator );
        this.conditions.selectedCampaignTypes = this.checkboxFilterPipe.transform( this.campaignTypes );
        this.conditions.selectedCampaignCategories = this.itemValuesPipe.transform( this.selectedCampaignCategories, apiParamValueSeparator );
        this.conditions.selectedCampaignStatuses = this.checkboxFilterPipe.transform( this.campaignStatuses );
        this.conditions.selectedStatuses = this.checkboxFilterPipe.transform( this.conversionStatuses );

        if ( this.conditions.selectedPeriodBase == this.periodBase.conversionDate ) {
            this.campaignReportTableColumnNames = campaignReportTableColumnNamesByConversionDate;
        } else {
            this.campaignReportTableColumnNames = campaignReportTableColumnNamesByConfirmationDate;
        }
        this.reportService.getCampaignReport( this.conditions, this.findZoneId() ).subscribe(
                ( campaignReport: CampaignReport ) => {
                    this.reportItems = campaignReport.reportItems;
                    this.summary = campaignReport.summary;
                    this.currencyCode = campaignReport.currency;
                    this.isLoading = false;
                    doNext();
                },
                error => {
                    this.reportItems = [];
                    this.summary = null;
                    this.processError( error );
                }
            );
    }

    exportCampaignReportToCSV(): void {
        this.summary.campaignId = this.localizationService.localize( 'TOTAL' ) + ':';
        this.exportTableToCSV( this.reportItems.concat( this.summary ), this.campaignReportTableColumnNames,
            this.conditions.fromDate, this.conditions.toDate, exportFileLocalizationNames.campaignReport );
    }

    toggleConversion( targetConversionIndex: string ): void {
        if ( this.selectedConversionIndex != targetConversionIndex ) {
            this.selectedConversionIndex = targetConversionIndex;
        } else {
            this.selectedConversionIndex = '';
        }
    }

    drawTable(): void {
        this.tableOptions = this.googleChartsService.getTableOptions( this.reportItems, this.campaignReportTableColumnNames );
        this.tableOptions.options['frozenColumns'] = 2;
        this.currentPageSize = this.tableOptions.options.pageSize;
    }

    setTablePageSize( size: number ): void {
        this.tableOptions.options.pageSize = size;
        this.drawTable();
    }

    showDownloadConfirmationPopup( ) {
        this.emailService.findLoginStaffEmail().subscribe(
                ( email: string ) => {
                    if ( email) {
                        this.email = email;
                        this.isShowDownloadConfirmationPopup = true;
                        this.setDownloadConfirmationPopupConfiguration(email);
                    }else{
                        this.setEmailUpdatePopupConfiguration();
                    }
                },
                error => {
                    this.processError( error );
                }
            );
    }

    setDownloadConfirmationPopupConfiguration(email: String) {
        this.downloadConfirmationPopupConfiguration.title = "Download";
        this.downloadConfirmationPopupConfiguration.message = "A download link will be sent to your email address "+ this.email +" when the report is ready ";
        this.downloadConfirmationPopupConfiguration.actionConfirmationButtonName = "OK";
        this.downloadConfirmationPopupConfiguration.actionCancellationButtonName = "Cancel";
        this.downloadConfirmationPopupConfiguration.actionConfirmationButtonClass = 'text-center-xs buttons-xs';
        this.downloadConfirmationPopupConfiguration.isActionConfirmationButtonLeft = false;
    }
    
    confirmDownloadProcess( isConfirmed: boolean ) {
        if ( isConfirmed ) {
            this.isShowDownloadConfirmationPopup = false;
            const staffId = localStorage.getItem( localStorageName.accountId);
            this.reportService.sendCampaignReportToSQSForDownloading(this.getConditions(), "CAMPAIGN",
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

    getConditions(): CampaignReportConditions {
        return this.conditions;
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
    }

    pressOkButtonOfEmailUpdatePopup() {
        this.isShowEmailUpdatePopup = false;
        this.isShowDownloadInformationPopup = false;
    }

    pressOkButtonOfDownloadFailPopup() {
        this.isShowDownloadFailPopup = false;
    }
}