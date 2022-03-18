import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ItemGroup, Checkbox, Country, Campaign, Tab } from '../../../../shared/models';
import {
    campaignTab,
    hasCategoryChildren,
    campaignTypes,
    affiliationStatuses,
    affiliationStatus,
    affiliationStatusLocalization,
    ResponseMessageAfterApplyCampaign
} from '../../../../shared/constants';
import {
    CampaignService,
    SiteService,
    CheckboxService,
    CampaignTabService,
    CategoryService,
    CountryService,
    CreativeService,
    PublisherAccountService,
    LocalStorageService
} from '../../../../shared/services';
import { CheckboxFilterPipe, DecodeStringPipe } from '../../../../shared/pipes';
import { TranslateService } from '@ngx-translate/core';
import { Response } from "@angular/http";
import { MultiCampaignApplicationComponent } from "../campaign-base/multi-campaign-application.component";
import { env } from '../../../../../environments/environment';
import { forkJoin } from 'rxjs';

@Component( {
    templateUrl: 'campaign-advanced-search.component.html',
})

export class CampaignAdvancedSearchComponent extends MultiCampaignApplicationComponent {
    campaignTypes: Checkbox[] = [];
    affiliationStatus: any = affiliationStatus;
    affiliationStatuses: Checkbox[] = [];
    keyword: string;
    categoryGroups: ItemGroup[] = [];
    hasCategoryChildren: boolean = hasCategoryChildren;
    selectedCategories: ItemGroup[] = [];
    affiliationStatusLocalization = affiliationStatusLocalization;
    campaignTab: any = campaignTab;
    isCountrySelectionEnabled = env.isCountrySelectionEnabled;
    countryCheckBoxes: Checkbox[] = [];
    countryNames = {};
    isGlobalPublisher: boolean = false;

    constructor(
        protected route: ActivatedRoute,
        protected campaignTabService: CampaignTabService,
        protected campaignService: CampaignService,
        protected siteService: SiteService,
        protected checkboxService: CheckboxService,
        protected checkboxFilterPipe: CheckboxFilterPipe,
        protected translate: TranslateService,
        protected countryService: CountryService,
        private categoryService: CategoryService,
        private creativeService: CreativeService,
        protected publisherAccountService: PublisherAccountService,
        protected localStorageService: LocalStorageService,
        private decodeStringPipe: DecodeStringPipe) {
        super( siteService, campaignService, campaignTabService, localStorageService, publisherAccountService);
    }

    ngOnInit() {
        //this.campaignTypes = this.checkboxService.initCheckboxes( campaignTypes );
        this.affiliationStatuses = this.checkboxService.initCheckboxes( affiliationStatuses );

        this.categoryService.getCategories().subscribe( categories => {
            this.categoryGroups = categories;
        } );

        this.route.params.subscribe( params => {
            this.keyword = this.decodeStringPipe.transform( params['name'] );
            let campaignId: number = parseInt(params['id']);
            let tab = params['tab'];
            if (campaignId && this.keyword) {
                this.search();
                let siteId = this.siteService.getCurrentSiteId();
                if (tab) {
                    this.showCampaignWithTab(campaignId, tab, siteId);
                } else {
                    this.showCampaignWithDefaultTab(campaignId, siteId);
                }
            }
        });

        if ( this.isCountrySelectionEnabled ) {
            this.checkGlobalPublisher();
        }
    }

    search() {
        this.isLoading = true;
        let selectedCampaignTypes: Checkbox[] = this.checkboxFilterPipe.transform( this.campaignTypes );
        let selectedAffiliationStatuses: Checkbox[] = this.checkboxFilterPipe.transform( this.affiliationStatuses );
        let selectedCountriesCodes: Checkbox[] = this.checkboxFilterPipe.transform( this.countryCheckBoxes );

        this.campaignService.searchCampaigns(
            this.siteService.getCurrentSiteId(),
            this.keyword,
            this.selectedCategories,
            selectedCampaignTypes,
            selectedAffiliationStatuses,
            selectedCountriesCodes ).subscribe(
            ( response: any ) => {
                this.campaigns = response.content;
                this.setCurrency();
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
            );
    }

    onCategoryChanged( selectedCategories: ItemGroup[] ) {
        this.selectedCategories = selectedCategories;
    }

    apply() {
        this.isLoading = true;
        this.isApplied = false;
        this.isFailed = false;

        let siteId = this.siteService.getCurrentSiteId();
        let selectedCampaignIds: number[] = [];

        for ( let i: number = 0; i < this.campaigns.length; i++ ) {
            if ( this.campaigns[i].isSelected ) {
                selectedCampaignIds.push( this.campaigns[i].id );
            }
        }

        this.campaignService.applyCampaignsAndGetResponseStatus( siteId, selectedCampaignIds ).subscribe(
            ( responseStatus: number ) => {
                if ( responseStatus ) {
                    this.setMessageAfterApplyCampaign(responseStatus);
                    this.search();
                } else {
                    this.responseMessage = ResponseMessageAfterApplyCampaign.unknown;
                    this.isFailed = true;
                    this.isLoading = false;
                }
            },
            (error: Response) => {
                this.setMessageAfterApplyCampaign(error.status);
            }
        );
    }

    isStatusChecked(status:string, selectedAffiliationStatuses: Checkbox[]) : boolean{
        for (let AffiliateStatus of selectedAffiliationStatuses){
            if (AffiliateStatus.name == status && AffiliateStatus.value == true){
                return true;
            }
        }
        return false;
    }

    addStatusCondition(StatusName : string, selectedAffiliationStatuses: Checkbox[]) : void {
        if(!this.isStatusChecked(StatusName, selectedAffiliationStatuses))
        {
            let checkBoxHolder : Checkbox = new Checkbox(StatusName, true);
            selectedAffiliationStatuses.push(checkBoxHolder);
        }
    }

    checkGlobalPublisher( ): void {
        this.publisherAccountService.isGlobalPublisher().subscribe(
            ( isGlobalPublisher: boolean ) => {
                this.isGlobalPublisher = isGlobalPublisher;
                if ( isGlobalPublisher ) {
                    this.setCountries();
                }
            }
        );
    }

    setCountries() {
        this.countryService.getCountries().subscribe(
            ( countries: Country[] ) => {
                this.countryCheckBoxes = this.checkboxService.initCheckboxes( countries.map( country => country.code ) );
                this.countryNames = countries.reduce(( result, country ) => {
                    result[country.code] = country.name;
                    return result;
                }, {});
            }
        )
    }

    showCampaignWithTab( campaignId: number, tab: string , siteId: number) {
        forkJoin( [this.creativeService.listCreativeAvailabilities( siteId, campaignId ), this.campaignService.isAffiliated( campaignId, siteId )] ).subscribe( data => {
            let campaign: Campaign = data[0];
            let isAffiliated = data[1];
            let availableTabs = this.generateAvailableTabs( campaign );
            let searchedTab = availableTabs.find( availableTab => availableTab.name == tab ).value ? tab : this.campaignTab.details;
            this.showCampaign( campaignId, this.keyword, searchedTab, isAffiliated );
        } );
    }

    showCampaignWithDefaultTab( campaignId: number, siteId: number) {
        this.campaignService.isAffiliated( campaignId, siteId ).subscribe( (isAffiliated: boolean) => {
            this.showCampaign( campaignId, this.keyword, this.campaignTab.details, isAffiliated );
        });
    }

    generateAvailableTabs( campaign: Campaign ): Tab[] {
        return [
            { name: campaignTab.details, value: true },
            { name: campaignTab.banners, value: campaign.imageCreativeGroupAvailable },
            { name: campaignTab.textLinks, value: campaign.textLinksAvailable },
            { name: campaignTab.customCreatives, value: campaign.customCreativesAvailable },
            { name: campaignTab.productFeed, value: campaign.productFeedAvailable },
            { name: campaignTab.seoContent, value: campaign.seoContentAvailable },
            { name: campaignTab.affiliateLink, value: campaign.quickLinkAvailable }
        ];
    }
}
