import { Component } from '@angular/core';
import { Item, ItemGroup } from 'src/app';
import {
    apiParamValueSeparator,
    campaignTabName,
    campaignTypes,
    localStorageName
} from '../../../../shared/constants';
import { CampaignCount } from '../../../../shared/models';
import { CampaignSearchBaseComponent } from "../campaign-base";
import {
    CampaignService,
    CampaignTabService,
    CategoryService,
    GoogleChartsService,
    LocalStorageService,
    PublisherAccountService,
    SiteService
} from '../../../../shared/services';
import { ActivatedRoute, Router } from '@angular/router';
import { ItemValuesPipe } from '../../../../shared/pipes';

@Component( {
    selector: 'app-campaigns-listing',
    templateUrl: './campaigns-listing.component.html',
    styleUrls: ['./campaigns-listing.component.css']
} )
export class CampaignsListingComponent extends CampaignSearchBaseComponent {
    keyword: string;
    isLoading: boolean;
    isFailed: boolean = false;
    isSearchingConditionExpanded: boolean;
    campaignCount: CampaignCount;

    campaignCategories: ItemGroup[] = [];
    campaignTypes: ItemGroup[] = [];
    countries: ItemGroup[] = [];
    selectedCampaignCategories: Item[] = [];
    selectedCampaignTypes: Item[] = [];
    selectedCountries: Item[] = [];

    campaignTabs: Item[];

    siteId: number;

    searchedKeyword: string = '';
    searchedCampaignCategories: string = '';
    searchedCampaignTypes: string = '';
    searchedCountries: string = '';

    selectedTabCount:number | string = '0';
    campaignTabName = campaignTabName;

    tab: string;

    constructor(
        private campaignService: CampaignService,
        private siteService: SiteService,
        private googleChartsService: GoogleChartsService,
        protected campaignTabService: CampaignTabService,
        protected localStorageService: LocalStorageService,
        protected publisherAccountService: PublisherAccountService,
        private categoryService: CategoryService,
        private router: Router,
        private route: ActivatedRoute,
        private itemValuesPipe: ItemValuesPipe ) {
        super( campaignTabService, localStorageService, publisherAccountService );
    }

    ngOnInit() {
        this.siteId = this.siteService.getCurrentSiteId();
        this.isSearchingConditionExpanded = !this.googleChartsService.isSmartPhoneWidth();
        this.setCurrency();

        this.categoryService.getCategories()
            .subscribe( categories => {
                this.campaignCategories = categories;
                this.campaignCategories.forEach( campaignCategory => {
                    this.selectedCampaignCategories.forEach( selectedCampaignCategories => {
                        if ( campaignCategory.value == selectedCampaignCategories.value ) {
                            campaignCategory.checked = true;
                        }
                    })
                });
            } );

        this.campaignTypes = campaignTypes;

        this.campaignService.findCustomerCountries()
            .subscribe( ( customerCountries: ItemGroup[] ) => {
                this.countries = customerCountries;
            },
            error => {
                this.isFailed = true;
            } );

        this.route.queryParams.subscribe( params => {
            this.isLoading = true;
            this.searchedKeyword = params['keyword'];
            this.searchedCampaignCategories = params['categories'];
            this.searchedCampaignTypes = params['campaignTypes'];
            this.searchedCountries = params['customerCountries'];

            this.keyword = this.searchedKeyword ? this.searchedKeyword : '';
            this.selectedCampaignCategories = this.searchedCampaignCategories ? this.transform( this.searchedCampaignCategories ) : [];
            this.selectedCampaignTypes = this.searchedCampaignTypes ? this.transform( this.searchedCampaignTypes ) : [];
            this.selectedCountries = this.searchedCountries ? this.transform( this.searchedCountries ) : [];


            this.campaignService.countCampaignSummaries( this.siteId, this.searchedKeyword, this.searchedCampaignCategories, this.searchedCampaignTypes, this.searchedCountries )
                .subscribe(( campaignCount : CampaignCount ) => {
                    this.campaignCount = campaignCount;
                    this.createCampaignTabItems();
                    this.setCurrentTabCount( this.selectedTabName);
                    this.updateTab();
                    this.isLoading = false;
                },
                error => {
                    this.isLoading = false;
                    this.isFailed = true;
                });
            this.search();
        });
    }

    getCurrentTab() {
        return this.router.url.split( /[//]+/ ).pop().split( /[/?]+/ ).shift();
    }

    setCurrentTabCount( selectedTabName: string ) {
        var selectedTab = this.campaignTabs.find( campaignTab => campaignTab.name == selectedTabName );
        this.selectedTabCount = selectedTab.value;
    }

    changeTab( tabName: string ) {
        this.setCurrentTabCount( tabName );
        this.navigateCampaignTab( [`/dashboard/sites/campaigns/listing/${tabName.toLowerCase()}`] );
    }

    createCampaignTabItems() {
        this.campaignTabs = [
            new Item( campaignTabName.recommended, this.campaignCount.featuredCampaignCount + this.campaignCount.fastestGrowingCampaignCount + this.campaignCount.topCampaignCount ),
            new Item( campaignTabName.available, this.campaignCount.unaffiliatedCampaignCount ),
            new Item( campaignTabName.applied, this.campaignCount.appliedCampaignCount ),
            new Item( campaignTabName.affiliated, this.campaignCount.affiliatedCampaignCount ),
            new Item( campaignTabName.rejected, this.campaignCount.rejectedCampaignCount ),
            new Item( campaignTabName.paused, this.campaignCount.pausedCampaignCount ),
            new Item( campaignTabName.terminated, this.campaignCount.terminatedCampaignCount )
        ]
    }

    onCampaignCategoryChanged( selectedCampaignCategories: ItemGroup[] ) {
        this.selectedCampaignCategories = selectedCampaignCategories;
    }

    onCampaignTypeChanged( selectedCampaignTypes: ItemGroup[] ) {
        this.selectedCampaignTypes = selectedCampaignTypes;
    }

    onCountryChanged( selectedCountries: ItemGroup[] ) {
        this.selectedCountries = selectedCountries;
    }

    search() {
        this.searchedKeyword = this.keyword;
        this.searchedCampaignCategories = this.itemValuesPipe.transform( this.selectedCampaignCategories, apiParamValueSeparator );
        this.searchedCampaignTypes = this.itemValuesPipe.transform( this.selectedCampaignTypes, apiParamValueSeparator );
        this.searchedCountries = this.itemValuesPipe.transform( this.selectedCountries, apiParamValueSeparator );
        this.navigateCampaignTab( [] );
    }

    navigateCampaignTab( path: string[] ) {
        this.router.navigate( path, {
            queryParams: {
                keyword: this.searchedKeyword,
                categories: this.searchedCampaignCategories,
                campaignTypes: this.searchedCampaignTypes,
                customerCountries: this.searchedCountries
            }, replaceUrl: true
        });
    }

    transform( searchedItem: string ) {
        return searchedItem.split( apiParamValueSeparator ).map( element => new Item( '', element ) );
    }

    updateTab() {
        this.route.params.subscribe( params => {
            this.tab = params['tab'];
            if ( this.tab ) {
                if ( this.tab === campaignTabName.available ) {
                    this.changeTab( campaignTabName.available );
                }
            }
        } );
    }

    needReCentralAffiliatedTab() {
        return this.isTutorialActivated() && this.isSmartPhone() && this.getCurrentStep() == this.tutorialStep[this.tutorialStep.tapAffiliated]
    }

    get selectedTabName() {
        const currentTab = this.getCurrentTab();
        return currentTab[0].toUpperCase() + currentTab.substr(1).toLowerCase();
    }

    getRightClassBaseOnLocale() {
        if ( this.needReCentralAffiliatedTab() ) {
            const locale = this.localStorageService.getStringItem( localStorageName.locale );
            return `right-${locale}`;
        }
        return '';
    }
}
