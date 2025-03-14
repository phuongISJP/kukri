import {
    BonusReportConditions,
    campaignPlaceHolder,
    CampaignReportConditions,
    CampaignService,
    CategoryService,
    Checkbox,
    CheckboxService,
    ConversionReportConditions,
    conversionStatus,
    conversionStatuses,
    conversionStatusNames,
    Country,
    CountryService,
    defaultTableOption,
    deviceTypes,
    EmailService,
    FileService,
    fractionalDigitCountInExportedReport,
    GoogleChartsService,
    GoogleTableOptions,
    hasCampaignChildren,
    hasCategoryChildren,
    Item,
    ItemGroup,
    LocalizationService,
    MerchantAccountService,
    merchantPlaceHolder,
    notSelectedItem,
    periodBase,
    periodExportLocalizationNames,
    PermissionService,
    PopupConfiguration,
    PublisherAccountService,
    PublisherAgencyService,
    publisherPlaceHolder,
    publisherTypes,
    Report,
    ReportConditions,
    ReportService,
    ResponseStatusCodes,
    sitePlaceHolder,
    SiteService,
    staffAccountSettingPage,
    tablePageSizes
} from '../../shared';
import { env } from '../../../environments/environment';
import { forkJoin, Observable, Subject } from 'rxjs';
import { debounceTime, filter, tap } from 'rxjs/operators';

export class BaseReportComponent<M, C extends ReportConditions> {

    conversionStatus = conversionStatuses;
    deviceType = deviceTypes;
    tablePageSizes = tablePageSizes;
    countries: Country[] = [];
    selectedCountry: Country;
    defaultItem: Item = notSelectedItem;
    publisherTypes = publisherTypes;

    isCountrySelectionEnabled: boolean = env.isCountrySelectionEnabled;
    hasCampaignChildren: boolean = hasCampaignChildren;
    hasCategoryChildren: boolean = hasCategoryChildren;

    merchantPlaceHolder: string = merchantPlaceHolder;
    publisherPlaceHolder: string = publisherPlaceHolder;
    campaignPlaceHolder: string = campaignPlaceHolder;
    sitePlaceHolder: string = sitePlaceHolder;
    dueTime = 1000;
    campaignKeyword$: Subject<string> = new Subject<string>();
    siteKeyword$: Subject<string> = new Subject<string>();
    publisherKeyword$: Subject<string> = new Subject<string>();
    merchantKeyword$: Subject<string> = new Subject<string>();

    selectedMerchantNames: Item[] = [];
    selectedPublisherNames: Item[] = [];
    selectedCampaignNames: Item[] = [];
    selectedSiteNames: Item[] = [];
    selectedSiteTypes: Item[] = [];
    selectedSiteCategories: Item[] = [];
    selectedCampaignCategories: Item[] = [];
    selectedPublisherAgency: Item = null;

    merchantNames: Item[] = [];
    publisherNames: Item[] = [];
    campaignNames: Item[] = [];
    siteNames: Item[] = [];

    siteTypes: Item[] = [];
    categories: ItemGroup[] = [];
    campaignTypes: Checkbox[] = [];
    campaignStatuses: Checkbox[] = [];

    publisherAgencyForSelector: Item[] = [];

    conditions: C;
    isLoading: boolean;
    isFailed: boolean;
    isHide: boolean;
    selectedCountryCode: string = "";
    staffCountryCode: string;
    isPublisherTypeSelectionEnabled: boolean;
    globalCountryCode: string;
    countriesHasPendingForMerchantPayment: any[];
    merchantPaymentApprovedEnableConfiguration :any[];
    campaignLoading: boolean = false;
    siteLoading: boolean = false;
    publisherNameLoading: boolean = false;
    merchantNameLoading: boolean = false;

    // Google charts table
    reportItems: M[];
    currentPageItems: M[];
    reportItemGroups: M[][] = [];
    summary: M;
    tableOptions: GoogleTableOptions;
    tableColumnNames: string[] = [];

    // Initialize by pre-defined constants.
    periodBase = periodBase;
    conversionStatusNames = conversionStatusNames;
    currentPageSize = 10;
    currentPage = 1;
    totalPages = 1;
    currencyCode: string;
    tableOption = defaultTableOption;

    selectedConversionIndex: string = '';
    conversionStatuses: Checkbox[] = [];
    email: string;

    isShowDownloadConfirmationPopup: boolean = false;
    isShowDownloadInformationPopup: boolean = false;
    isShowDownloadFailPopup: boolean = false;
    isShowEmailUpdatePopup: boolean = false;
    isAllCountryDataAccessPermitted: boolean = false;

    downloadConfirmationPopupConfiguration = new PopupConfiguration();
    downloadInformationPopupConfiguration = new PopupConfiguration();
    downloadFailPopupConfiguration = new PopupConfiguration();
    emailUpdatePopupConfiguration = new PopupConfiguration();
    protected readonly Number = Number;

    constructor( protected localizationService: LocalizationService,
                 protected fileService: FileService,
                 protected merchantAccountService: MerchantAccountService,
                 protected publisherAccountService: PublisherAccountService,
                 protected campaignService: CampaignService,
                 protected siteService: SiteService,
                 protected reportService: ReportService,
                 protected googleChartsService: GoogleChartsService,
                 protected categoryService: CategoryService,
                 protected checkboxService: CheckboxService,
                 protected publisherAgencyService: PublisherAgencyService,
                 protected countryService: CountryService,
                 protected emailService: EmailService,
                 protected permissionService: PermissionService ) {
    }

    handleCampaignSearch( ) {
        this.campaignKeyword$.pipe(
            filter( keyword => keyword && keyword.length > 0 ),
            debounceTime( this.dueTime ),
            tap( () => this.campaignLoading = true ),
        ).subscribe( keyword => this.loadCampaigns( keyword ) );
    }

    handleMerchantSearch( ) {
        this.merchantKeyword$.pipe(
            filter( keyword => keyword && keyword.length > 0 ),
            debounceTime( this.dueTime ),
            tap( () => this.merchantNameLoading = true ),
        ).subscribe( keyword => this.loadMerchants( keyword ) );
    }

    handlePublisherSiteSearch( ) {
        this.siteKeyword$.pipe(
            filter( keyword => keyword && keyword.length > 0 ),
            debounceTime( this.dueTime ),
            tap( () => this.siteLoading = true ),
        ).subscribe( keyword => this.loadSites( keyword ) );
    }

    handlePublisherNameSearch( ) {
        this.publisherKeyword$.pipe(
            filter( keyword => keyword && keyword.length > 0 ),
            debounceTime( this.dueTime ),
            tap( () => this.publisherNameLoading = true ),
        ).subscribe( keyword => this.loadPublishers( keyword ) );
    }

    resetSearchedList(): void {
        this.merchantNames = [];
        this.publisherNames = [];
        this.campaignNames = [];
        this.siteNames = [];
    }

    getActiveCountriesAndSetDefaultSelectedCountryCode(): void {
        this.isLoading = true;
        const countriesIndex: number = 0;
        const countryCodeIndex: number = 1;
        forkJoin( [this.countryService.getActiveCountries(), this.countryService.getStaffCountryCode()] )
            .subscribe(
            ( responseData: any[] ) => {
                this.countries = responseData[countriesIndex];
                this.selectedCountryCode = responseData[countryCodeIndex];
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            } );
    }

    saveConditions( localStorageName: string ): void {
        localStorage.setItem( localStorageName, JSON.stringify( this.conditions ) );
    }

    loadMerchants( inputCondition: string ): void {
        this.merchantAccountService.getMerchantAccounts( inputCondition )
            .subscribe( merchantNames => {
                this.merchantNames = merchantNames;
                this.merchantNameLoading = false;
            },
            error => {
                this.isFailed = true;
                this.merchantNameLoading = false;
            });
    }

    loadPublishers( inputCondition: string ): void {
        this.publisherAccountService.getPublisherAccounts( inputCondition )
            .subscribe( publisherNames => {
                this.publisherNames = publisherNames;
                this.publisherNameLoading = false;
            },
            error => {
                this.isFailed = true;
                this.publisherNameLoading = false;
            });
    }

    loadCampaigns( inputCondition: string ): void {
        this.campaignService.getCampaigns( inputCondition, this.selectedCountryCode )
            .subscribe( campaignNames => {
                this.campaignNames = campaignNames;
                this.campaignLoading = false;
            },
            error => {
                this.isFailed = true;
                this.campaignLoading = false;
            });
    }

    loadSites( inputCondition: string ): void {
        this.siteService.getSites( inputCondition )
            .subscribe( siteNames => {
                this.siteNames = siteNames;
                this.siteLoading = false;
            },
            error => {
                this.isFailed = true;
                this.siteLoading = false;
            });
    }

    loadSiteTypes(): void {
        this.siteService.getSiteTypes().subscribe(
            ( siteTypes: Item[] ) => {
                this.siteTypes = siteTypes;
                this.translateSiteTypeNames();
            }
        );
    }

    loadNonEmptySiteTypes(): void {
        this.siteService.getNonEmptySiteTypes().subscribe(
            ( siteTypes: Item[] ) => {
                this.siteTypes = siteTypes;
                this.translateSiteTypeNames();
            }
        );
    }

    loadCategories(): void {
        this.categoryService.getCategories().subscribe( categories => {
            this.categories = categories;
        });
    }

    loadCampaignTypes(): void {
        this.campaignService.getCampaignTypes().subscribe(
            ( campaignTypes: Item[] ) => {
                this.campaignTypes = this.checkboxService.initCheckboxes( campaignTypes.map( campaignType => campaignType.name ) );
            }
        );
    }

    loadCampaignStatuses(): void {
        this.campaignService.getCampaignStatuses().subscribe(
            ( campaignStatuses: Item[] ) => {
                this.campaignStatuses = this.checkboxService.initCheckboxes( campaignStatuses.map( campaignStatus => campaignStatus.name ) );
            }
        );
    }

    loadPublisherAgency(): void {
        this.publisherAgencyForSelector.push( this.defaultItem );
        this.publisherAgencyService.getPublisherAgencies()
            .subscribe(( publisherAgencies: Item[] ) => {
                this.publisherAgencyForSelector =
                    this.publisherAgencyForSelector.concat(
                        publisherAgencies.map(
                            item => new Item( item.name, item.value ) ) );
                this.isLoading = false;
            }, error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    translateSiteTypeNames(): void {
        this.siteTypes.forEach( siteType => siteType.name = this.localizationService.localize( siteType.name ) );
    }

    onMerchantChanged( selectedMerchantNames: Item[] | any ): void {
        this.selectedMerchantNames = selectedMerchantNames;
    }

    onPublisherChanged( selectedPublisherNames: Item[] | any ): void {
        this.selectedPublisherNames = selectedPublisherNames;
    }

    onCampaignChanged( selectedCampaignNames: Item[] | any ): void {
        this.selectedCampaignNames = selectedCampaignNames;
    }

    onSiteChanged( selectedSiteNames: Item[] | any ): void {
        this.selectedSiteNames = selectedSiteNames;
    }

    onSiteTypeChanged( selectedSiteTypes: Item[] | any ): void {
        this.selectedSiteTypes = selectedSiteTypes;
    }

    onSiteCategoryChanged( selectedSiteCategories: ItemGroup[] | any ) {
        this.selectedSiteCategories = selectedSiteCategories;
    }

    onCampaignCategoryChanged( selectedCampaignCategories: ItemGroup[] | any ) {
        this.selectedCampaignCategories = selectedCampaignCategories;
    }

    onPublisherAgencyChanged( selectedPublisherAgency: Item | any ): void {
        this.selectedPublisherAgency = selectedPublisherAgency;
        if ( selectedPublisherAgency != null ) {
            this.conditions.publisherAgencyId = Number( selectedPublisherAgency.value );
        } else {
            this.conditions.publisherAgencyId = Number( this.defaultItem.value );
        }
    }

    exportTableToCSV( report: any[], reportHeader: string[], periodFrom: string, periodTo: string, exportFileName: string ): void {
        const reportHeaderClone: string[] = reportHeader.slice();
        const reportToExport: string[][] = this.googleChartsService.jsonArrayToDataTable( report, reportHeaderClone );
        this.localizationService.localizeMultiple( reportHeaderClone );
        reportToExport.unshift( reportHeaderClone );
        this.reportService.roundNumericReportData( reportToExport, fractionalDigitCountInExportedReport );

        const localizationParameters: { [key: string]: string } = {};
        localizationParameters[periodExportLocalizationNames.periodFrom] = periodFrom;
        localizationParameters[periodExportLocalizationNames.periodTo] = periodTo;

        this.localizationService.localizeWithParameters( exportFileName, localizationParameters ).subscribe(
            fileName => {
                this.fileService.downloadCSVFile( reportToExport, fileName );
            });
    }

    processError( error: any ): void {
        if ( !( error instanceof Response ) || error.status != ResponseStatusCodes.notFound ) {
            this.isFailed = true;
        }
        this.isLoading = false;
    }

    findZoneId(): string {
        return this.countries.filter( country => country.code === this.selectedCountryCode )[0].zoneId;
    }

    drawTable( currentPage: number = 1 ): void {
        this.splitArrayIntoPages();
        const reportItems = this.reportItemGroups[currentPage - 1];
        this.tableOptions = this.googleChartsService.getTableOptions( reportItems, this.tableColumnNames );
        this.tableOptions.options['frozenColumns'] = this.tableOption;
        this.tableOptions.options.sort = 'disable';
    }
    
    loadReportItems<R extends Report<M>>( reportDetail: Observable<R>, doNext ): void {
        this.isLoading = true;
        reportDetail.subscribe(
            report => {
                this.reportItems = report.reportItems;
                this.summary = report.summary;
                this.currencyCode = report.currency;
                this.isLoading = false;
                this.isHide = false;
                doNext();
            },
            error => {
                this.resetReportData();
                this.processError( error );
                this.isFailed = true;
            });
    }

    setTablePageSize( size: number ): void {
        this.tableOptions.options.pageSize = size;
        this.currentPageSize = size;
        this.drawTable();
    }

    pageChanged( event: number ): void {
        this.drawTable(event);
    }

    splitArrayIntoPages() {
        this.reportItemGroups = [];
        if (this.reportItems && this.reportItems.length > 0) {
            this.reportItems.forEach((item, index) => {
                const pageIndex = Math.floor(index / this.currentPageSize);
                if (!this.reportItemGroups[pageIndex]) {
                    this.reportItemGroups[pageIndex] = [];
                }
                this.reportItemGroups[pageIndex].push(item);
            });
            this.currentPageItems = this.reportItemGroups[0];
            this.totalPages = this.reportItemGroups.length;
        }
    }

    resetReportData(): void{
        this.reportItems = [];
        this.summary = null;
    }

    toggleConversion( targetConversionIndex: string ): void {
        if ( this.selectedConversionIndex != targetConversionIndex ) {
            this.selectedConversionIndex = targetConversionIndex;
        } else {
            this.selectedConversionIndex = '';
        }
    }

    showDownloadConfirmationPopup( conditions: C ) {
        this.conditions = conditions;
        this.emailService.findStaffEmail().subscribe(
            ( email: string ) => {
                if ( email ) {
                    this.email = email;
                    this.isShowDownloadConfirmationPopup = true;
                    this.setDownloadConfirmationPopupConfiguration();
                } else {
                    this.setEmailUpdatePopupConfiguration();
                }
            },
            error => {
                this.processError( error );
            }
        );
    }

    setDownloadConfirmationPopupConfiguration() {
        this.downloadConfirmationPopupConfiguration.title = "Download";
        this.downloadConfirmationPopupConfiguration.message = "A download link will be sent to your email address " + this.email + " when the report is ready.";
        this.downloadConfirmationPopupConfiguration.actionConfirmationButtonName = "OK";
        this.downloadConfirmationPopupConfiguration.actionCancellationButtonName = "Cancel";
        this.downloadConfirmationPopupConfiguration.actionConfirmationButtonClass = 'text-center-xs buttons-xs';
        this.downloadConfirmationPopupConfiguration.isActionConfirmationButtonLeft = false;
    }

    confirmDownloadProcess( isConfirmed: boolean ) {
        this.isLoading = true;
        if ( isConfirmed && this.conditions instanceof CampaignReportConditions ) {
            this.isShowDownloadConfirmationPopup = false;
            this.reportService.requestCampaignReportForAsyncExport( this.conditions, this.findZoneId() ).subscribe(
                success => {
                    this.isLoading = false;
                    this.setDownloadProcessInformationPopConfiguration();
                },
                error => {
                    this.isLoading = false;
                    this.setDownloadFailPopupConfiguration( error );
                }
            );
        } else if ( isConfirmed && this.conditions instanceof ConversionReportConditions ) {
            this.isShowDownloadConfirmationPopup = false;
            if ((this.conditions as ConversionReportConditions).isNewTest) {
                this.reportService.newRequestConversionReportForAsyncExport( this.conditions,
                    this.findZoneId() ).subscribe(
                    success => {
                        this.isLoading = false;
                        this.setDownloadProcessInformationPopConfiguration();
                    },
                    error => {
                        this.isLoading = false;
                        this.setDownloadFailPopupConfiguration( error );
                    }
                );
            } else {
                this.reportService.requestConversionReportForAsyncExport( this.conditions,
                    this.findZoneId() ).subscribe(
                    success => {
                        this.isLoading = false;
                        this.setDownloadProcessInformationPopConfiguration();
                    },
                    error => {
                        this.isLoading = false;
                        this.setDownloadFailPopupConfiguration( error );
                    }
                );
            }

        } else if ( isConfirmed && this.conditions instanceof BonusReportConditions) {
            this.isShowDownloadConfirmationPopup = false;
            this.reportService.requestBonusReportForAsyncExport( this.conditions,
                this.findZoneId() ).subscribe(
                success => {
                    this.isLoading = false;
                    this.setDownloadProcessInformationPopConfiguration();
                },
                error => {
                    this.isLoading = false;
                    this.setDownloadFailPopupConfiguration( error );
                }
                );
        }
        else {
            this.isLoading = false;
            this.isShowDownloadConfirmationPopup = false;
        }
    }

    setDownloadProcessInformationPopConfiguration() {
        this.isShowDownloadInformationPopup = true;
        this.downloadInformationPopupConfiguration.title = "Your request has been accepted!";
        this.downloadInformationPopupConfiguration.message = "It may take several minutes for the system to prepare the report. Please kindly wait for the email. Thank you.";
        this.downloadInformationPopupConfiguration.actionConfirmationButtonName = "OK";
        this.downloadInformationPopupConfiguration.actionConfirmationButtonClass = 'text-center';
    }

    setDownloadFailPopupConfiguration( errorResponse: any ) {
        this.isShowDownloadFailPopup = true;
        this.downloadFailPopupConfiguration.title = "Sorry! Your request failed.";
        this.downloadFailPopupConfiguration.messageWithInnerHtml = "<span class='wrapped-err-msg'>"+ "Error code: " + errorResponse.status + "<br><br>" + "Error message: " + errorResponse.error.errorMessage +"</span>";
        this.downloadFailPopupConfiguration.actionConfirmationButtonName = "OK";
        this.downloadFailPopupConfiguration.actionConfirmationButtonClass = 'text-center';
    }

    setEmailUpdatePopupConfiguration() {
        this.isShowEmailUpdatePopup = true;
        this.emailUpdatePopupConfiguration.title = "Download";
        this.emailUpdatePopupConfiguration.messageWithInnerHtml = "An available email address is required to download the report. Please " + `<a href=` + staffAccountSettingPage + ` target='_blank'>update your email address</a>`
            + " and try again.";
        this.emailUpdatePopupConfiguration.actionConfirmationButtonName = "OK";
        this.emailUpdatePopupConfiguration.actionConfirmationButtonClass = 'text-center';
    }

    confirmDownloadInformationPopup() {
        this.isLoading = false;
        this.isShowDownloadInformationPopup = false;
    }

    confirmEmailUpdatePopup() {
        this.isLoading = false;
        this.isShowEmailUpdatePopup = false;
        this.isShowDownloadInformationPopup = false;
    }

    confirmDownloadFailPopup() {
        this.isShowDownloadFailPopup = false;
    }

    setPublisherTypeSelectionValue(): void {
        forkJoin(
            [this.permissionService.isAllCountryDataAccessPermitted(),
            this.countryService.getStaffCountryCode()] ).subscribe(
            ( data: any[] ) => {
                this.isAllCountryDataAccessPermitted = data[0];
                this.staffCountryCode = data[1];
                this.checkPublisherType();
            });
    }

    checkPublisherType() {
        this.isPublisherTypeSelectionEnabled = 
            this.staffCountryCode == this.globalCountryCode
            || ( this.isAllCountryDataAccessPermitted
                    && this.selectedCountryCode == this.globalCountryCode );
    }

    enablePublisherType() {
        if ( this.isCountrySelectionEnabled ) {
            this.getGlobalCountryCode();
            this.setPublisherTypeSelectionValue();
        } else {
            this.isPublisherTypeSelectionEnabled = false;
        }
    }

    setPublisherType() {
        this.conditions.selectedPublisherType = publisherTypes[0].value;
        this.checkPublisherType();
    }

    getGlobalCountryCode() {
        this.countryService.getGlobalCountryCode().subscribe(
            ( globalCountryCode: string ) => {
                this.globalCountryCode = globalCountryCode;
            });
    }

    setConversionStatuses() {
        const statuses = Object.assign([], this.conversionStatus);
        this.countriesHasPendingForMerchantPayment.some(item => {
            if (item.countryCode == this.selectedCountryCode && item.hasPendingMerchantPayment)
                return true;
        }) ? statuses.push(conversionStatus.pendingForMerchantPayment) : statuses;

        this.merchantPaymentApprovedEnableConfiguration.some( item => {
            if ( item.countryCode == this.selectedCountryCode && item.isMerchantPaymentApprovedEnabled )
                return true;
        }) ? statuses.push( conversionStatus.merchantPaymentApproved ) : statuses;

        this.conversionStatuses = this.checkboxService.initCheckboxes(statuses);
    }

    changeConversionStatusAndPublisherType() {
        this.setPublisherType();
        this.setConversionStatuses();
        this.resetSearchedList();
    }

    initConversionStatuses() {
        forkJoin(
                [ this.countryService.getPendingForMerchantPayment(),
                  this.countryService.getMerchantPaymentApprovedEnableConfiguration()] ).subscribe(
                ( data: any[] ) => {
                    this.countriesHasPendingForMerchantPayment = data[0];
                    this.merchantPaymentApprovedEnableConfiguration = data[1];
                    this.setConversionStatuses();
                });

    }
}
