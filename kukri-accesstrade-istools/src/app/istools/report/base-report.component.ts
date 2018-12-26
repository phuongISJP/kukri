import { Item, ItemGroup, Checkbox } from '../../shared/models';
import {
    conversionStatuses,
    deviceTypes,
    tablePageSizes,
    hasMerchantChildren,
    hasPublisherChildren,
    hasCampaignChildren,
    hasSiteChildren,
    hasSiteTypeChildren,
    hasCategoryChildren,
    hasSearchMerchantButton,
    hasSearchPublisherButton,
    hasSearchCampaignButton,
    hasSearchSiteButton,
    merchantElementId,
    publisherElementId,
    campaignElementId,
    siteElementId,
    merchantPlaceHolder,
    publisherPlaceHolder,
    campaignPlaceHolder,
    sitePlaceHolder,
    periodExportLocalizationNames,
    fractionalDigitCountInExportedReport,
    campaignsNotFoundErrorMessage,
    sitesNotFoundErrorMessage
} from '../../shared/constants';
import {
    FileService,
    LocalizationService,
    MerchantAccountService,
    PublisherAccountService,
    CampaignService,
    SiteService,
    ReportService,
    GoogleChartsService,
    CategoryService,
    CheckboxService
} from '../../shared/services';
import { Response } from "@angular/http";

export class BaseReportComponent {

    conversionStatus = conversionStatuses;
    deviceType = deviceTypes;
    tablePageSizes = tablePageSizes;

    hasMerchantChildren: boolean = hasMerchantChildren;
    hasPublisherChildren: boolean = hasPublisherChildren;
    hasCampaignChildren: boolean = hasCampaignChildren;
    hasSiteChildren: boolean = hasSiteChildren;
    hasSiteTypeChildren: boolean = hasSiteTypeChildren;
    hasCategoryChildren: boolean = hasCategoryChildren;

    hasSearchMerchantButton: boolean = hasSearchMerchantButton;
    hasSearchPublisherButton: boolean = hasSearchPublisherButton;
    hasSearchCampaignButton: boolean = hasSearchCampaignButton;
    hasSearchSiteButton: boolean = hasSearchSiteButton;

    merchantElementId: string = merchantElementId;
    publisherElementId: string = publisherElementId;
    campaignElementId: string = campaignElementId;
    siteElementId: string = siteElementId;

    merchantPlaceHolder: string = merchantPlaceHolder;
    publisherPlaceHolder: string = publisherPlaceHolder;
    campaignPlaceHolder: string = campaignPlaceHolder;
    sitePlaceHolder: string = sitePlaceHolder;

    selectedMerchantNames: Item[] = [];
    selectedPublisherNames: Item[] = [];
    selectedCampaignNames: Item[] = [];
    selectedSiteNames: Item[] = [];
    selectedSiteTypes: Item[] = [];
    selectedSiteCategories: Item[] = [];
    selectedCampaignCategories: Item[] = [];

    merchantNames: Item[] = [];
    publisherNames: Item[] = [];
    campaignNames: Item[] = [];
    siteNames: Item[] = [];

    siteTypes: Item[] = [];
    categories: ItemGroup[] = [];
    campaignTypes: Checkbox[] = [];
    campaignStatuses: Checkbox[] = [];

    conditions: any;
    isLoading: boolean;
    isFailed: boolean;

    constructor(
        protected localizationService: LocalizationService,
        protected fileService: FileService,
        protected merchantAccountService: MerchantAccountService,
        protected publisherAccountService: PublisherAccountService,
        protected campaignService: CampaignService,
        protected siteService: SiteService,
        protected reportService: ReportService,
        protected googleChartsService: GoogleChartsService,
        protected categoryService: CategoryService,
        protected checkboxService: CheckboxService
    ) {
    }

    saveConditions( localStorageName: string ): void {
        localStorage.setItem( localStorageName, JSON.stringify( this.conditions ) );
    }

    loadMerchants( inputCondition: string ): void {
        this.isLoading = true;
        this.merchantAccountService.getMerchantAccounts( inputCondition )
        .subscribe( merchantNames => {
            this.merchantNames = merchantNames;
            this.isLoading = false;
        },
        error => {
            this.isFailed = true;
            this.isLoading = false;
        } );
    }

    loadPublishers( inputCondition: string ): void {
        this.isLoading = true;
        this.publisherAccountService.getPublisherAccounts( inputCondition )
        .subscribe( publisherNames => {
            this.publisherNames = publisherNames;
            this.isLoading = false;
        },
        error => {
            this.isFailed = true;
            this.isLoading = false;
        } );
    }

    loadCampaigns( inputCondition: string ): void {
        this.isLoading = true;
        this.campaignService.getCampaigns( inputCondition )
        .subscribe( campaignNames => {
            this.campaignNames = campaignNames;
            this.isLoading = false;
        },
        error => {
            this.isFailed = true;
            this.isLoading = false;
        } );
    }

    loadSites( inputCondition: string ): void {
        this.isLoading = true;
        this.siteService.getSites( inputCondition )
        .subscribe( siteNames => {
            this.siteNames = siteNames;
            this.isLoading = false;
        },
        error => {
            this.isFailed = true;
            this.isLoading = false;
        } );
    }

    loadSiteTypes(): void {
        this.siteService.getSiteTypes().subscribe(
            ( siteTypes: Item[] ) => {
                this.siteTypes = siteTypes;
                this.translateSiteTypeNames();
            }
        );
    }

    loadCategories(): void {
        this.categoryService.getCategories().subscribe( categories => {
            this.categories = categories;
        } );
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

    translateSiteTypeNames(): void {
        this.siteTypes.forEach( siteType => siteType.name = this.localizationService.localize( siteType.name ) );
    }

    onMerchantChanged( selectedMerchantNames: Item[] ): void {
        this.selectedMerchantNames = selectedMerchantNames;
    }

    onPublisherChanged( selectedPublisherNames: Item[] ): void {
        this.selectedPublisherNames = selectedPublisherNames;
    }

    onCampaignChanged( selectedCampaignNames: Item[] ): void {
        this.selectedCampaignNames = selectedCampaignNames;
    }

    onSiteChanged( selectedSiteNames: Item[] ): void {
        this.selectedSiteNames = selectedSiteNames;
    }

    onSiteTypeChanged( selectedSiteTypes: Item[] ): void {
        this.selectedSiteTypes = selectedSiteTypes;
    }

    onSiteCategoryChanged( selectedSiteCategories: ItemGroup[] ) {
        this.selectedSiteCategories = selectedSiteCategories;
    }

    onCampaignCategoryChanged( selectedCampaignCategories: ItemGroup[] ) {
        this.selectedCampaignCategories = selectedCampaignCategories;
    }

    exportTableToCSV( report: any[], reportHeader: string[], periodFrom: string, periodTo: string, exportFileName: string ): void {
        let reportHeaderClone: string[] = reportHeader.slice();
        let reportToExport: string[][] = this.googleChartsService.jsonArrayToDataTable( report, reportHeaderClone );
        this.localizationService.localizeMultiple( reportHeaderClone );
        reportToExport.unshift( reportHeaderClone );
        this.reportService.roundNumericReportData( reportToExport, fractionalDigitCountInExportedReport );

        let localizationParameters: { [key: string]: string } = {};
        localizationParameters [ periodExportLocalizationNames.periodFrom ] = periodFrom;
        localizationParameters [ periodExportLocalizationNames.periodTo ] = periodTo;

        this.localizationService.localizeWithParameters( exportFileName, localizationParameters ).subscribe(
            fileName => {
                this.fileService.downloadCSVFile( reportToExport, fileName );
            } );
    }

    processError( error: any ): void {
        if ( !(error instanceof Response)
                || ( error.json().errorMessage != campaignsNotFoundErrorMessage
                        && error.json().errorMessage != sitesNotFoundErrorMessage ) ) {
            this.isFailed = true;
        }
        this.isLoading = false;
    }
}
