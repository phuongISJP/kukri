import { 
    Checkbox,
    Country,
    Item,
    ItemGroup,
    ReportConditions,
    GoogleTableOptions,
    Report
} from '../../shared/models';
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
    tablePageSizes,
    periodBase,
    conversionStatusNames,
    defaultTableOption
} from '../../shared/constants';
import {
    CampaignService,
    CategoryService,
    CheckboxService,
    FileService,
    GoogleChartsService,
    LocalizationService,
    MerchantAccountService,
    PublisherAccountService,
    PublisherAgencyService,
    ReportService,
    SiteService
} from '../../shared/services';
import { Response } from "@angular/http";
import { env } from "../../../environments/environment";
import { forkJoin, Observable } from "rxjs";
import { CountryService } from "../../shared/services/common/country.service";

export class BaseReportComponent<M, C extends ReportConditions> {

    conversionStatus = conversionStatuses;
    deviceType = deviceTypes;
    tablePageSizes = tablePageSizes;
    countries: Country[] = [];
    selectedCountry: Country;
    defaultItem: Item = notSelectedItem;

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
    selectedCountryCode: string = "";

    // Google charts table
    reportItems: M[];
    summary: M;
    tableOptions: GoogleTableOptions;
    tableColumnNames: string[] = [];
    
    // Initialize by pre-defined constants.
    periodBase = periodBase;
    conversionStatusNames = conversionStatusNames;
    currentPageSize: number;
    currencyCode: string;
    tableOption = defaultTableOption;

    selectedConversionIndex: string = '';
    conversionStatuses: Checkbox[] = [];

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
        protected countryService: CountryService ) {
    }

    getCountriesAndSetDefaultSelectedCountryCode(): void {
        this.isLoading = true;
        const countriesIndex: number = 0;
        const countryCodeIndex: number = 1;
        forkJoin( [this.countryService.getCountries(), this.countryService.getStaffCountryCode()] )
            .subscribe(
            ( responseData: any[] ) => {
                this.countries = responseData[countriesIndex];
                this.selectedCountryCode = responseData[countryCodeIndex];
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
            });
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
            });
    }

    loadCampaigns( inputCondition: string ): void {
        this.isLoading = true;
        this.campaignService.getCampaigns( inputCondition, this.selectedCountryCode )
            .subscribe( campaignNames => {
                this.campaignNames = campaignNames;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            });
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
            this.conditions.publisherAgencyId = Number( this.defaultItem.value );
        }
    }

    exportTableToCSV( report: any[], reportHeader: string[], periodFrom: string, periodTo: string, exportFileName: string ): void {
        let reportHeaderClone: string[] = reportHeader.slice();
        let reportToExport: string[][] = this.googleChartsService.jsonArrayToDataTable( report, reportHeaderClone );
        this.localizationService.localizeMultiple( reportHeaderClone );
        reportToExport.unshift( reportHeaderClone );
        this.reportService.roundNumericReportData( reportToExport, fractionalDigitCountInExportedReport );

        let localizationParameters: { [key: string]: string } = {};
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

    drawTable( ): void {
        this.tableOptions = this.googleChartsService.getTableOptions( this.reportItems, this.tableColumnNames );
        this.tableOptions.options['frozenColumns'] = this.tableOption;
        this.currentPageSize = this.tableOptions.options.pageSize;
    } 
    
    loadReportItems<R extends Report<M>>( reportDetail: Observable<R>, doNext ): void {
        this.isLoading = true;
        reportDetail.subscribe(
            report => {
                this.reportItems = report.reportItems;
                this.summary = report.summary;
                this.currencyCode = report.currency;
                this.isLoading = false;
                doNext();
            },
            error => {
                this.resetReportData();
                this.processError( error );
            });
    }

    setTablePageSize( size: number ): void {
        this.tableOptions.options.pageSize = size;
        this.drawTable();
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
}
