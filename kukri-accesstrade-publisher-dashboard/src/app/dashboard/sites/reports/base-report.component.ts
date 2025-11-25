import { forkJoin, of } from 'rxjs';
import {
    accepted,
    CampaignService,
    cancel,
    conversionLocalizationMessages,
    conversionStatus,
    CountryService,
    CreativeService,
    CUSTOM_SORTING_ASC,
    CUSTOM_SORTING_DESC,
    FileService,
    fractionalDigitCountInExportedReport,
    GoogleChartsService,
    Item,
    ItemGroup,
    LocalizationService,
    periodBase,
    periodExportLocalizationNames,
    PopupConfiguration,
    PublisherAccountService,
    ReportService,
    ResponseStatusCodes,
    SiteService,
    tablePageSizes
} from '../../../shared';
import { mergeMap } from "rxjs/operators";

export class BaseReportComponent {

    conversionStatus = conversionStatus;
    deviceTypeForSelector: ItemGroup[] = [];
    selectedSubIdType: Item;
    tablePageSizes = tablePageSizes;
    conversionStatuses: ItemGroup[] = [];
    dateTypeForSelector: ItemGroup[] = [];
    selectedConversionStatus: Item;
    selectedDateType: Item;
    selectedDeviceType: Item;
    selectedCampaigns: ItemGroup[] = [];
    campaignsForSelector: ItemGroup[] = [];
    hasCampaignChildren: boolean = false;
    selectedCampaign: Item;
    creativesForSelector: ItemGroup[] = [];
    hasCreativeChildren: boolean = false;
    selectedCreative: Item;
    // Others
    conditions: any;
    isLoading: boolean;
    isFindingReport: boolean;
    isFailed: boolean;
    zoneId: string;
    email: string;
    isPendingAndApprovedForMerchantPayment: boolean;
    isMerchantPaymentApproved: boolean;

    isShowDownloadConfirmationPopup: boolean = false;
    isShowDownloadInformationPopup: boolean = false;
    isSearchingConditionExpanded = true;

    downloadConfirmationPopupConfiguration = new PopupConfiguration();
    downloadInformationPopupConfiguration = new PopupConfiguration();

    showLoadingBtn: boolean = false;
    campaignsPlaceHolder: string = 'Campaign Name';

    allItemsCount: number;
    currentPageSize: number;
    currentPage: number;
    sortDirection = CUSTOM_SORTING_ASC;
    sortColumnIndex = 0;
    constructor(
        protected creativeService: CreativeService,
        protected siteService: SiteService,
        protected campaignService: CampaignService,
        protected googleChartsService: GoogleChartsService,
        protected reportService: ReportService,
        protected localizationService: LocalizationService,
        protected fileService: FileService,
        protected countryService: CountryService,
        protected publisherAccountService: PublisherAccountService,
    ) {

    }

    saveConditions( localStorageName: string ) {
        localStorage.setItem( localStorageName, JSON.stringify( this.conditions ) );
    }

    loadConditions( localStorageName: string ) {
        let conditions: any = JSON.parse( localStorage.getItem( localStorageName ) );
        if ( !conditions ) {
            return;
        }

        this.conditions = conditions;

        if ( this.conditions.selectedCampaignId && Number( this.conditions.selectedCampaignId ) != 0 ) {
            this.selectedCampaign = new Item( this.conditions.selectedCampaignName, this.conditions.selectedCampaignId );
        }

        if ( this.conditions.selectedCampaignIds && this.conditions.selectedCampaignNames && this.conditions.selectedCampaignNames.length > 0 ) {
            const campaignIds = this.conditions.selectedCampaignIds.split('&');
            const campaignNames = this.conditions.selectedCampaignNames;
            this.selectedCampaigns = [new ItemGroup(campaignNames[0], campaignIds[0])];
        }

        if ( this.conditions.selectedCreativeId && Number( this.conditions.selectedCreativeId ) != 0 ) {
            this.selectedCreative = new Item( this.conditions.selectedCreativeName, this.conditions.selectedCreativeId );
        }

        if(this.conditions.selectedSubIdType){
            this.selectedSubIdType = new Item(this.conditions.selectedSubIdType);
        }

        if(this.conditions.selectedConversionStatus){
            this.selectedConversionStatus = new Item(this.conditions.selectedConversionStatus);
        }

        if(this.conditions.selectedPeriodBase){
            this.selectedDateType = new Item(this.conditions.selectedPeriodBase);
        }

        if(this.conditions.selectedDeviceType){
            this.selectedDeviceType = new Item(this.conditions.selectedDeviceType);
        }

        if(this.conditions.selectedCampaigns && this.conditions.selectedCampaigns.length > 0){
            this.selectedCampaigns = this.conditions.selectedCampaigns;
        }
    }

    loadCampaigns() {
        this.isLoading = true;
        this.campaignService.listAffiliatedRejectedProhibitedCampaignsName( this.siteService.getCurrentSiteId() ).pipe( mergeMap(
            ( campaigns: ItemGroup[] ) => {
                this.campaignsForSelector = campaigns;
                let selectedCampaignId: number = Number( this.conditions.selectedCampaignId );
                if ( selectedCampaignId > 0 ) {
                    return this.creativeService.listCreativeSummaries( this.siteService.getCurrentSiteId(), selectedCampaignId );
                } else {
                    return of( undefined );
                }
            } ) ).subscribe( {
            next: ( creatives: ItemGroup[] ) => {
                this.creativesForSelector = creatives;
                this.setCreativeNamesForSelector( this.creativesForSelector );
                this.isLoading = false;
            },
            error: () => {
                this.isFailed = true;
                this.isLoading = false;
            }
        } );

    }

    onCampaignChanged( selectedCampaign: Item ) {
        this.selectedCampaign = selectedCampaign;

        if ( selectedCampaign != null ) {
            this.conditions.selectedCampaignId = Number( selectedCampaign.value );
            this.conditions.selectedCampaignName = selectedCampaign.name;
        } else {
            this.conditions.selectedCampaignId = null;
            this.conditions.selectedCampaignName = null;
        }
    }

    loadCreatives( selectedCampaign: Item ) {
        this.onCampaignChanged( selectedCampaign );

        if ( selectedCampaign && selectedCampaign.value ) {
            this.isLoading = true;

            this.creativeService.listCreativeSummaries( this.siteService.getCurrentSiteId(), Number( this.conditions.selectedCampaignId ) ).subscribe(
                ( creatives: ItemGroup[] ) => {
                    this.creativesForSelector = creatives;
                    this.setCreativeNamesForSelector( this.creativesForSelector );
                    this.isLoading = false;
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            );
        } else {
            this.creativesForSelector = [];
            this.onCreativeChanged( null );
        }
    }

    onCreativeChanged( selectedCreative: Item ) {
        this.selectedCreative = selectedCreative;

        if ( selectedCreative && selectedCreative.value ) {
            this.conditions.selectedCreativeId = selectedCreative.value.toString();
            this.conditions.selectedCreativeName = selectedCreative.name;
        } else {
            this.conditions.selectedCreativeId = null;
            this.conditions.selectedCreativeName = null;
        }
    }

    private setCreativeNamesForSelector( creatives: ItemGroup[] ) {
        if ( !creatives ) {
            return;
        }

        for ( let i = 0; i < creatives.length; i++ ) {
            if ( !creatives[ i ].name || creatives[ i ].name.length == 0 ) {
                creatives[ i ].name = creatives[ i ].value.toString();
            }
        }
    }

    exportTableToCSV( report: any[], reportHeader: string[], periodFrom: string, periodTo: string, exportFileName: string, reportPropertyNameToFlatten: string = "" ): void {
        this.showLoadingBtn = true;
        let reportHeaderClone: string[] = reportHeader.slice();
        let reportToExport: string[][] = [];
        if ( reportPropertyNameToFlatten ) {
            let flattenedData: { [index: number]: Object } = this.reportService.flattenPropertyOfReport( report, reportPropertyNameToFlatten );
            reportToExport = this.reportService.addHeadersToExportData( flattenedData, reportHeader.slice() );
        } else {
            reportToExport = this.googleChartsService.jsonArrayToDataTable( report, reportHeader.slice() );
            this.localizationService.localizeMultiple( reportHeaderClone );
            reportToExport.unshift( reportHeaderClone );
        }
        this.reportService.roundNumericReportData( reportToExport, fractionalDigitCountInExportedReport );

        let localizationParameters: { [key: string]: string } = {};
        localizationParameters [ periodExportLocalizationNames.periodFrom ] = periodFrom;
        localizationParameters [ periodExportLocalizationNames.periodTo ] = periodTo;

        this.localizationService.localizeWithParameters( exportFileName, localizationParameters ).subscribe(
            fileName => {
                this.fileService.downloadCSVFile( reportToExport, fileName );
                setTimeout(() => {
                    this.showLoadingBtn = false;
                }, 1000);
            }, error => {
                setTimeout(() => {
                    this.showLoadingBtn = false;
                }, 1000);
            });
    }

    loadZoneId() {
        this.isLoading = true;
        this.countryService.getZoneId().subscribe(
            ( zoneId: string ) => {
                this.zoneId = zoneId;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            } )
    }

    showDownloadConfirmationPopup( conditions: any ) {
        this.conditions = conditions;
        this.publisherAccountService.getEmail().subscribe(
            ( email: string ) => {
                this.email = email;
                this.isShowDownloadConfirmationPopup = true;
                this.setDownloadConfirmationPopupConfiguration();
            },
            error => {
                this.processError( error );
            }
        );
    }

    setDownloadConfirmationPopupConfiguration() {
        this.downloadConfirmationPopupConfiguration.title = this.localizationService.localize( conversionLocalizationMessages.confirmationPopupTitle );
        const message: { [key: string]: string } = {};
        message["email"] = this.email;
        this.localizationService.localizeWithParameters( conversionLocalizationMessages.confirmationPopupMessage, message ).subscribe(
            ( localizedString: string ) => {
                this.downloadConfirmationPopupConfiguration.message = localizedString;
                this.downloadConfirmationPopupConfiguration.actionConfirmationButtonName = accepted;
                this.downloadConfirmationPopupConfiguration.actionCancellationButtonName = cancel;
                this.downloadConfirmationPopupConfiguration.actionConfirmationButtonClass = 'text-center-xs buttons-xs';
                this.downloadConfirmationPopupConfiguration.isActionConfirmationButtonLeft = false;
            }
        );
    }

    setDownloadProcessInformationPopupConfiguration() {
        this.isShowDownloadInformationPopup = true;
        this.downloadInformationPopupConfiguration.title = this.localizationService.localize( conversionLocalizationMessages.informationPopupTitle );
        this.downloadInformationPopupConfiguration.message = this.localizationService.localize( conversionLocalizationMessages.informationPopupMessage );
        this.downloadInformationPopupConfiguration.actionConfirmationButtonName = accepted;
        this.downloadInformationPopupConfiguration.actionConfirmationButtonClass = 'text-center';
    }

    processError( error: any ): void {
        if ( !( error instanceof Response ) || error.status != ResponseStatusCodes.notFound ) {
            this.isFailed = true;
        }
        this.isLoading = false;
    }

    confirmDownloadInformationPopup() {
        this.isLoading = false;
        this.isShowDownloadInformationPopup = false;
    }

    initConversionStatus() {
        forkJoin( [this.countryService.isPendingFormerchantPayment(),
        this.countryService.isMerchantPaymentApprovedEnable()] ).subscribe(
            ( [isPendingAndApprovedForMerchantPayment, isMerchantPaymentApproved]: any[] ) => {
                this.isPendingAndApprovedForMerchantPayment = isPendingAndApprovedForMerchantPayment;
                this.isMerchantPaymentApproved = isMerchantPaymentApproved;
                this.conversionStatuses.push( new ItemGroup( this.conversionStatus.all ) );
                this.conversionStatuses.push( new ItemGroup( this.conversionStatus.approved ) );
                if (this.conditions && this.conditions.selectedPeriodBase == periodBase.conversionDate) {
                    if (this.isPendingAndApprovedForMerchantPayment) {
                        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.approvedAndPendingForMerchant));
                    }
                }
                if (this.conditions && this.conditions.selectedPeriodBase == periodBase.confirmationDate) {
                    if (this.isPendingAndApprovedForMerchantPayment) {
                        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.approvedAndPendingForMerchant));
                    }
                    if ( this.isMerchantPaymentApproved ) {
                        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.merchantPaymentApproved));
                    }
                }
                this.conversionStatuses.push( new ItemGroup( this.conversionStatus.pending ) );
                this.conversionStatuses.push( new ItemGroup( this.conversionStatus.rejected ) );
            },
            error => {
                this.conversionStatuses.push( new ItemGroup( this.conversionStatus.all ) );
                this.conversionStatuses.push( new ItemGroup( this.conversionStatus.approved ) );
                this.conversionStatuses.push( new ItemGroup( this.conversionStatus.pending ) );
                this.conversionStatuses.push( new ItemGroup( this.conversionStatus.rejected ) );
            });
    }

    changeConversionStatusSelectorForConversionDate() {
        this.conversionStatuses = [];
        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.all, this.conversionStatus.all));
        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.approved, this.conversionStatus.approved));
        if (this.isPendingAndApprovedForMerchantPayment) {
            this.conversionStatuses.push(
                new ItemGroup(this.conversionStatus.approvedAndPendingForMerchant, this.conversionStatus.approvedAndPendingForMerchant),
            );
        }
        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.pending, this.conversionStatus.pending));
        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.rejected, this.conversionStatus.rejected));
    }

    changeConversionStatusSelectorForConfirmationDate() {
        this.conversionStatuses = [];
        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.all, this.conversionStatus.all));
        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.approved, this.conversionStatus.approved));
        if (this.isPendingAndApprovedForMerchantPayment) {
            this.conversionStatuses.push(
                new ItemGroup(this.conversionStatus.approvedAndPendingForMerchant, this.conversionStatus.approvedAndPendingForMerchant),
            );
        }
        if ( this.isMerchantPaymentApproved ) {
            this.conversionStatuses.push( new ItemGroup( this.conversionStatus.merchantPaymentApproved ) );
        }
        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.rejected));
    }

    changeConversionStatusSelectorForPaidDate() {
        this.conversionStatuses = [];
        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.approved, this.conversionStatus.approved));
    }

    
    sortByColumnTable( data: any[], columnNames: any[], columnIndex: number){
        if (this.sortColumnIndex === columnIndex) {
            this.sortDirection = this.sortDirection === CUSTOM_SORTING_ASC ? CUSTOM_SORTING_DESC : CUSTOM_SORTING_ASC;
            
        } else {
            this.sortColumnIndex = columnIndex;
            this.sortDirection = CUSTOM_SORTING_ASC;
        }
        data.sort((a, b) => {
            let valueA = a[columnNames[columnIndex]];
            let valueB = b[columnNames[columnIndex]];
            if (typeof valueA === "string") {
                valueA = valueA.toUpperCase();
                valueB = valueB.toUpperCase();
            }
            let comparison = 0;
            if (valueA > valueB) {
            comparison = 1;
            } else if (valueA < valueB) {
            comparison = -1;
            }
            return this.sortDirection === CUSTOM_SORTING_ASC ? comparison : -comparison;
        });
    }
}
