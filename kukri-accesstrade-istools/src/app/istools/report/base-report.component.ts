import { Checkbox, Country, Item, ItemGroup } from '../../shared/models';
import {
    campaignElementId,
    campaignPlaceHolder,
    conversionStatuses,
    deviceTypes,
    fractionalDigitCountInExportedReport,
    hasCampaignChildren,
    hasCategoryChildren,
    hasMerchantChildren,
    hasPublisherAgencyChildren,
    hasPublisherChildren,
    hasSearchCampaignButton,
    hasSearchMerchantButton,
    hasSearchPublisherButton,
    hasSearchSiteButton,
    hasSiteChildren,
    hasSiteTypeChildren,
    merchantElementId,
    merchantPlaceHolder,
    notSelectedItem,
    periodExportLocalizationNames,
    publisherElementId,
    publisherPlaceHolder,
    ResponseStatusCodes,
    siteElementId,
    sitePlaceHolder,
    tablePageSizes
} from '../../shared/constants';
import {
    CampaignService,
    CategoryService,
    CheckboxService,
    FileService,
    GoogleChartsService,
    LocalizationService,
    MerchantAccountService,
    PermissionService,
    PublisherAccountService,
    PublisherAgencyService,
    ReportService,
    SiteService
} from '../../shared/services';
import { Response } from "@angular/http";
import { env } from "../../../environments/environment";
import { forkJoin } from "rxjs/observable/forkJoin";
import { CountryService } from "../../shared/services/common/country.service";

export class BaseReportComponent {

    conversionStatus = conversionStatuses;
    deviceType = deviceTypes;
    tablePageSizes = tablePageSizes;
    countries: Country[] = [];

    isCountrySelectionEnabled: boolean = env.isCountrySelectionEnabled;
    hasMerchantChildren: boolean = hasMerchantChildren;
    hasPublisherChildren: boolean = hasPublisherChildren;
    hasCampaignChildren: boolean = hasCampaignChildren;
    hasSiteChildren: boolean = hasSiteChildren;
    hasSiteTypeChildren: boolean = hasSiteTypeChildren;
    hasCategoryChildren: boolean = hasCategoryChildren;
    hasPublisherAgencyChildren: boolean = hasPublisherAgencyChildren;

    hasSearchMerchantButton: boolean = hasSearchMerchantButton;
    hasSearchPublisherButton: boolean = hasSearchPublisherButton;
    hasSearchCampaignButton: boolean = hasSearchCampaignButton;
    hasSearchSiteButton: boolean = hasSearchSiteButton;
    isAllCountryDataAccessPermitted: boolean = false;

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
    selectedPublisherAgency : Item;

    merchantNames: Item[] = [];
    publisherNames: Item[] = [];
    campaignNames: Item[] = [];
    siteNames: Item[] = [];

    siteTypes: Item[] = [];
    categories: ItemGroup[] = [];
    campaignTypes: Checkbox[] = [];
    campaignStatuses: Checkbox[] = [];

    publisherAgencyForSelector: Item[] = [];

    conditions: any;
    isLoading: boolean;
    isFailed: boolean;
    selectedCountryCode: string = "";
    timeZone: string;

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
                 protected permissionService: PermissionService,
                 protected countryService: CountryService) {
    }

    checkAllCountryDataAccessPermitted(): void {
        this.isLoading = true;
        const countriesIndex: number = 0;
        const isAccessDataPermittedIndex: number = 1;
        const countryCodeIndex: number = 2;
        const timeZoneIndex: number = 3;
        forkJoin( [ this.countryService.getCountries(), this.permissionService.isAllCountryDataAccessPermitted(), this.countryService.getStaffCountryCode(), this.countryService.getTimeZone() ] )
            .subscribe(
                ( responseData: any[] ) => {
                    this.countries = responseData[ countriesIndex ];
                    this.isAllCountryDataAccessPermitted = JSON.parse( responseData[ isAccessDataPermittedIndex ] );
                    this.selectedCountryCode = this.isAllCountryDataAccessPermitted ? responseData[ countryCodeIndex ] : '';
                    this.timeZone = responseData[ timeZoneIndex ];
                    this.isLoading = false;
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            )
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

    loadPublisherAgency(): void {
        this.publisherAgencyForSelector.push(notSelectedItem);
        this.publisherAgencyService.getPublisherAgencies()
            .subscribe(( publisherAgencies: Item[] ) => {
                this.publisherAgencyForSelector = 
                    this.publisherAgencyForSelector.concat(
                            publisherAgencies.map(
                                    item => new Item(item.name, item.value)));
                this.isLoading = false;
        }, error => { 
            this.isFailed = true;
            this.isLoading = false;
        });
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

    onPublisherAgencyChanged( selectedPublisherAgency: Item ): void {
        this.selectedPublisherAgency = selectedPublisherAgency;
        if ( selectedPublisherAgency != null ) {
            this.conditions.publisherAgencyId = Number( selectedPublisherAgency.value );
        } else {
            this.conditions.publisherAgencyId = Number( notSelectedItem.value );
        }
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
        if ( !(error instanceof Response) || error.status != ResponseStatusCodes.notFound ) {
            this.isFailed = true;
        }
        this.isLoading = false;
    }
}
