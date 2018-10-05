import { Observable } from 'rxjs';
import { /*Campaign,*/ Item } from '../../shared/models';
import {
    conversionStatuses,
    deviceTypes,
    fractionalDigitCountInExportedReport,
    periodExportLocalizationNames,
    tablePageSizes,
    hasMerchantChildren,
    hasPublisherChildren,
    hasCampaignChildren,
    hasSiteChildren,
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
    sitePlaceHolder
} from '../../shared/constants';
import {
    FileService,
    LocalizationService,
    MerchantAccountService,
    PublisherAccountService,
    MerchantCampaignService,
    PublisherSiteService
} from '../../shared/services';

export class BaseReportComponent {

    conversionStatus = conversionStatuses;
    deviceType = deviceTypes;
    tablePageSizes = tablePageSizes;

    hasMerchantChildren: boolean = hasMerchantChildren;
    hasPublisherChildren: boolean = hasPublisherChildren;
    hasCampaignChildren: boolean = hasCampaignChildren;
    hasSiteChildren: boolean = hasSiteChildren;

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

    merchantNames: Item[] = [];
    publisherNames: Item[] = [];
    campaignNames: Item[] = [];
    siteNames: Item[] = [];

    conditions: any;
    isLoading: boolean;
    isFailed: boolean;

    constructor(
        protected localizationService: LocalizationService,
        protected fileService: FileService,
        protected merchantAccountService: MerchantAccountService,
        protected publisherAccountService: PublisherAccountService,
        protected merchantCampaignService: MerchantCampaignService,
        protected publisherSiteService: PublisherSiteService
    ) {
    }

    saveConditions( localStorageName: string ) {
        localStorage.setItem( localStorageName, JSON.stringify( this.conditions ) );
    }

    loadMerchants(inputCondition: string) {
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

    loadPublishers(inputCondition: string) {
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

    loadCampaigns(inputCondition: string) {
        this.isLoading = true;
        this.merchantCampaignService.getMerchantCampaigns( inputCondition )
        .subscribe( campaignNames => {
            this.campaignNames = campaignNames;
            this.isLoading = false;
        },
        error => {
            this.isFailed = true;
            this.isLoading = false;
        } );
    }

    loadSites(inputCondition: string) {
        this.isLoading = true;
        this.publisherSiteService.getPublisherSites( inputCondition )
        .subscribe( siteNames => {
            this.siteNames = siteNames;
            this.isLoading = false;
        },
        error => {
            this.isFailed = true;
            this.isLoading = false;
        } );
    }

    onMerchantChanged(selectedMerchantNames: Item[]) {
        this.selectedMerchantNames = selectedMerchantNames;
    }

    onPublisherChanged(selectedPublisherNames: Item[]) {
        this.selectedPublisherNames = selectedPublisherNames;
    }

    onCampaignChanged(selectedCampaignNames: Item[]) {
        this.selectedCampaignNames = selectedCampaignNames;
    }

    onSiteChanged(selectedSiteNames: Item[]) {
        this.selectedSiteNames = selectedSiteNames;
    }
}
