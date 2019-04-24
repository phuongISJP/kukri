import { Observable } from 'rxjs';
import { Campaign, Item, ItemGroup } from '../../../shared/models';
import {
    conversionStatus,
    deviceTypes,
    fractionalDigitCountInExportedReport,
    periodExportLocalizationNames,
    tablePageSizes,
    localStorageName
} from '../../../shared/constants';
import {
    CampaignService,
    CreativeService,
    FileService,
    GoogleChartsService,
    LocalizationService,
    ReportService,
    SiteService,
    CountryService 
} from '../../../shared/services';

export class BaseReportComponent {

    // Radio buttons
    conversionStatus = conversionStatus;
    deviceTypes = deviceTypes;
    tablePageSizes = tablePageSizes;

    // Autocomplete inputs
    campaignsForSelector: ItemGroup[] = [];
    hasCampaignChildren: boolean = false;
    selectedCampaign: Item;
    creativesForSelector: ItemGroup[] = [];
    hasCreativeChildren: boolean = false;
    selectedCreative: Item;


    // Others
    conditions: any;
    isLoading: boolean;
    isFailed: boolean;

    zoneId: string

    constructor(
        protected creativeService: CreativeService,
        protected siteService: SiteService,
        protected campaignService: CampaignService,
        protected googleChartsService: GoogleChartsService,
        protected reportService: ReportService,
        protected localizationService: LocalizationService,
        protected fileService: FileService,
        protected countryService: CountryService,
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

        if ( this.conditions.selectedCreativeId && Number( this.conditions.selectedCreativeId ) != 0 ) {
            this.selectedCreative = new Item( this.conditions.selectedCreativeName, this.conditions.selectedCreativeId );
        }
    }

    loadCampaigns() {
        this.isLoading = true;
        this.campaignService.listAffiliatedCampaignsName( this.siteService.getCurrentSiteId() ).flatMap(
            ( campaigns: ItemGroup[] ) => {
                this.campaignsForSelector = campaigns;
                let selectedCampaignId: number = Number( this.conditions.selectedCampaignId );
                if ( selectedCampaignId > 0 ) {
                    return this.creativeService.listCreativeSummaries( this.siteService.getCurrentSiteId(), selectedCampaignId );
                } else {
                    return Observable.of( undefined );
                }
            })
            .subscribe(( creatives: ItemGroup[] ) => {
                this.creativesForSelector = creatives;
                this.setCreativeNamesForSelector( this.creativesForSelector );
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            });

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
            } );
    }

    loadZoneId() {
        this.zoneId = localStorage.getItem( localStorageName.zoneId );
        if ( !this.zoneId ) {
            this.isLoading = true;
            this.countryService.getZoneId().subscribe(
                ( zoneId: string ) => {
                    this.zoneId = zoneId;
                    localStorage.setItem( localStorageName.zoneId, this.zoneId );
                    this.isLoading = false;
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            )
        }
    }

}
