import { BaseCampaignsListingComponent } from './base-campaigns-listing.component';
import { AfterViewChecked, Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { Item, ItemGroup } from 'src/app';
import { apiParamValueSeparator, campaignTabName, isSiteChange, localStorageName } from '../../../../shared/constants';
import { CampaignCount, CampaignSearchCondition } from '../../../../shared/models';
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
export class CampaignsListingComponent extends CampaignSearchBaseComponent implements AfterViewChecked{
    @ViewChild('tabMessage', { static: false }) tabMessage: ElementRef;
    @ViewChild('search', {static: false}) searchComponent: any;

    keyword: string;
    isLoading: boolean;
    isFailed: boolean = false;
    isSearchingConditionExpanded: boolean;
    campaignCount: CampaignCount;

    allSelector: ItemGroup[] = [];

    selectedCampaignCategories: Item[] = [];
    selectedCampaignTypes: Item[] = [];
    selectedCountries: Item[] = [];
    selectedCampaignApplications: Item[] = [];

    campaignTabs: Item[];

    siteId: number;

    searchedKeyword: string = '';
    searchedCampaignCategories: string = '';
    searchedCampaignTypes: string = '';
    searchedCountries: string = '';
    searchedCampaignApplications: string = '';

    selectedTabCount:number | string = '0';
    campaignTabName = campaignTabName;
    readonly defaultCampaignCount:number = 0;

    tab: string;
    campaignSearchCondition: CampaignSearchCondition = new CampaignSearchCondition();
    navIsFixed: boolean = false;
    position: number = 0;
    lastScrollTop = 0;
    childComponent;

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
        if ( this.localStorageService.getStringItem( isSiteChange ) ) {
            this.localStorageService.removeItem( isSiteChange );
            const tab = this.getCurrentTab();
            this.router.navigate( [`/dashboard/sites/campaigns/listing/${tab.toLowerCase()}`] );
        }
    }

    ngOnInit() {
        this.siteId = this.siteService.getCurrentSiteId();
        this.setCurrency();

        this.route.queryParams.subscribe( params => {
            this.isLoading = true;
            this.searchedKeyword = params['keyword'];
            this.searchedCampaignCategories = params['categories'];
            this.searchedCampaignTypes = params['campaignTypes'];
            this.searchedCountries = params['customerCountries'];
            this.searchedCampaignApplications = params['campaignApplications'];
            this.campaignSearchCondition = new CampaignSearchCondition(
                    this.searchedKeyword, this.searchedCampaignCategories,
                    this.searchedCampaignTypes, this.searchedCampaignApplications,
                    this.searchedCountries);

            this.keyword = this.searchedKeyword ? this.searchedKeyword : '';
            this.selectedCampaignCategories = this.searchedCampaignCategories ? this.transform( this.searchedCampaignCategories ) : [];
            this.selectedCampaignTypes = this.searchedCampaignTypes ? this.transform( this.searchedCampaignTypes ) : [];
            this.selectedCountries = this.searchedCountries ? this.transform( this.searchedCountries ) : [];
            this.selectedCampaignApplications = this.searchedCampaignApplications ? this.transform( this.searchedCampaignApplications ) : [];
            this.updateAllSelector();
            this.campaignService.countCampaignSummaries( this.siteId, this.searchedKeyword,
                    this.searchedCampaignCategories, this.searchedCampaignTypes,
                    this.searchedCampaignApplications, this.searchedCountries)
                .subscribe(( campaignCount : CampaignCount ) => {
                    this.campaignCount = campaignCount;
                    this.campaignService.countCampaignSummary.next(campaignCount);
                    this.createCampaignTabItems();
                    this.setCurrentTabCount( this.selectedTabName);
                    if (this.selectedTabCount === 0) {
                        this.navigateToFirstTab();
                    }
                    this.isLoading = false;
                },
                error => {
                    this.isLoading = false;
                    this.isFailed = true;
                });
        });
    }

    ngAfterViewChecked() {
        if (!this.childComponent.searchComponent) {
            this.childComponent.searchComponent = this.searchComponent;
        }
    }

    getCurrentTab() {
        return this.router.url.split( /[//]+/ ).pop().split( /[/?]+/ ).shift();
    }

    setCurrentTabCount( selectedTabName: string ) {
        const selectedTab = this.campaignTabs.find( campaignTab => campaignTab.name == selectedTabName );
        this.selectedTabCount = selectedTab.value;
    }

    changeTab( tabName: string ) {
        this.setCurrentTabCount( tabName );
        this.navigateCampaignTab( [`/dashboard/sites/campaigns/listing/${tabName.toLowerCase()}`] );
    }

    createCampaignTabItems() {
        this.campaignTabs = [
            new Item( campaignTabName.recommended,
                this.campaignCount.featuredCampaignCount +
                this.campaignCount.fastestGrowingCampaignCount +
                this.campaignCount.topCampaignCount
            ),
            new Item( campaignTabName.available, this.campaignCount.unaffiliatedCampaignCount ),
            new Item( campaignTabName.applied, this.campaignCount.appliedCampaignCount ),
            new Item( campaignTabName.affiliated, this.campaignCount.affiliatedCampaignCount ),
            new Item( campaignTabName.rejected, this.campaignCount.rejectedCampaignCount ),
            new Item( campaignTabName.paused, this.campaignCount.pausedCampaignCount ),
            new Item( campaignTabName.terminated, this.campaignCount.terminatedCampaignCount )
        ];
    }

    isNotExistingCampaign() {
        const campaignCount = Object.values( this.campaignCount ).reduce( ( a, b ) => a + b, 0 );
        const panelCampaignTab = document.getElementsByClassName( 'panel-campaign-tab' )[0];
        const isNotExisting = campaignCount === 0;
        panelCampaignTab.classList.toggle( 'not-existing-campaign', isNotExisting );
        return isNotExisting;
    }

    navigateCampaignTab( path: string[] ) {
        this.router.navigate( path, {
            queryParams: {
                keyword: this.searchedKeyword,
                categories: this.searchedCampaignCategories,
                campaignTypes: this.searchedCampaignTypes,
                customerCountries: this.searchedCountries,
                campaignApplications: this.searchedCampaignApplications
            }, replaceUrl: true
        }).then(() => {
            this.updateAllSelector();
        });
    }

    transform( searchedItem: string ) {
        return searchedItem.split( apiParamValueSeparator ).map( element => new Item( '', element ) );
    }

    needReCentralAffiliatedTab() {
        return this.isTutorialActivated() && this.isSmartPhone() && this.getCurrentStep() === this.tutorialStep[this.tutorialStep.tapAffiliated];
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
    @HostListener('window:scroll', [])
    onWindowScroll() {
        const panelSelectorElements = document.getElementsByClassName('panel-selector');
        if ((document.body.scrollTop > this.position && document.body.scrollTop < this.lastScrollTop)) {
            this.navIsFixed = true;
            document.getElementsByClassName('panel-campaign-tab')[0].classList.add('scroll-tab-to-top-msg');
            panelSelectorElements.length > 0 ? panelSelectorElements[0].classList.add('selector-to-top-msg') : null;
        } else {
            this.navIsFixed = false;
            document.getElementsByClassName('panel-campaign-tab')[0].classList.remove('scroll-tab-to-top-msg');
            panelSelectorElements.length > 0 ? panelSelectorElements[0].classList.remove('selector-to-top-msg') : null;
        }
        this.lastScrollTop = document.body.scrollTop;
    }

    activeCampaignSearch(isExpanded: boolean) {
        this.isSearchingConditionExpanded = isExpanded;
        setTimeout(() => {
            if (this.tabMessage) {
                this.position = this.tabMessage.nativeElement.getBoundingClientRect().top;
            }
        }, 100);
    }

    updateAllSelector(allSelector?: ItemGroup[]) {
        if (allSelector) {
            this.allSelector = allSelector;
        }
        if (this.allSelector.length > 0
            && (this.selectedCampaignCategories.length > 0 
                || this.selectedCampaignTypes.length > 0 
                || this.selectedCampaignApplications.length > 0
                || this.selectedCountries.length > 0)) {
            let selectedSelectors: Item[] = [];
            this.selectedCampaignCategories.concat(this.selectedCampaignTypes)
                .concat(this.selectedCampaignApplications).concat(this.selectedCountries)
                .forEach(data => {
                    const item = this.allSelector.find(selector => selector.value == data.value);
                    selectedSelectors.push(item);
            });
            this.childComponent.selectedSelectors = selectedSelectors;
        } else {
            this.childComponent.selectedSelectors = [];
        }
    }

    shareSelectedSelectors(component: BaseCampaignsListingComponent) {
        this.childComponent = component;
    }

    navigateToFirstTab() {
        if (this.campaignCount.topCampaignCount + this.campaignCount.featuredCampaignCount + this.campaignCount.fastestGrowingCampaignCount > 0) {
            this.navigateCampaignTab([`/dashboard/sites/campaigns/listing/${campaignTabName.recommended.toLowerCase()}`]);
        } else if (this.campaignCount.unaffiliatedCampaignCount > 0) {
            this.navigateCampaignTab([`/dashboard/sites/campaigns/listing/${campaignTabName.available.toLowerCase()}`]);
        } else if (this.campaignCount.appliedCampaignCount > 0) {
            this.navigateCampaignTab([`/dashboard/sites/campaigns/listing/${campaignTabName.applied.toLowerCase()}`]);
        } else if (this.campaignCount.affiliatedCampaignCount > 0) {
            this.navigateCampaignTab([`/dashboard/sites/campaigns/listing/${campaignTabName.affiliated.toLowerCase()}`]);
        } else if (this.campaignCount.rejectedCampaignCount > 0) {
            this.navigateCampaignTab([`/dashboard/sites/campaigns/listing/${campaignTabName.rejected.toLowerCase()}`]);
        } else if (this.campaignCount.pausedCampaignCount > 0) {
            this.navigateCampaignTab([`/dashboard/sites/campaigns/listing/${campaignTabName.paused.toLowerCase()}`]);
        } else if (this.campaignCount.terminatedCampaignCount > 0) {
            this.navigateCampaignTab([`/dashboard/sites/campaigns/listing/${campaignTabName.terminated.toLowerCase()}`]);
        }
    }
}
