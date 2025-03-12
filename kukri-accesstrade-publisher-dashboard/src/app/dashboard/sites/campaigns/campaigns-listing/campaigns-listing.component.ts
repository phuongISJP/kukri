import { BaseCampaignsListingComponent } from './base-campaigns-listing.component';
import {
    AfterViewChecked,
    ChangeDetectorRef,
    Component,
    ElementRef,
    HostListener,
    OnDestroy,
    OnInit,
    ViewChild
} from '@angular/core';
import { CountCampaignSummariesRequest, Item, ItemGroup } from 'src/app';
import {
    apiParamValueSeparator,
    CampaignCount,
    CampaignSearchCondition,
    campaignTabName,
    CampaignTabService,
    isSiteChange,
    localStorageName,
    LocalStorageService,
    PublisherAccountService,
    SiteService
} from '../../../../shared';
import { CampaignSearchBaseComponent } from '../campaign-base';
import { ActivatedRoute, Router } from '@angular/router';
import { AppState } from '../../../../store/app.state';
import { Store } from '@ngrx/store';
import {
    selectCountCampaignSummaries, selectIsFailed,
    selectIsLoading
} from '../../../../store/selectors/campaigns.selectors';
import { countCampaignSummaries } from '../../../../store/actions/campaigns.actions';
import { Subscription } from 'rxjs';
import { selectPublisherCurrency } from "../../../../store/selectors/account.selectors";

@Component( {
    selector: 'app-campaigns-listing',
    templateUrl: './campaigns-listing.component.html',
    styleUrls: ['./campaigns-listing.component.scss']
} )
export class CampaignsListingComponent extends CampaignSearchBaseComponent implements OnInit, AfterViewChecked, OnDestroy {
    @ViewChild('tabMessage') tabMessage: ElementRef;
    @ViewChild('search') searchComponent: any;

    keyword: string;
    isLoading: boolean;
    isFailed = false;
    isSearchingConditionExpanded: boolean;
    campaignCount: CampaignCount;

    allSelector: ItemGroup[] = [];

    selectedCampaignCategories: Item[] = [];
    selectedCampaignTypes: Item[] = [];
    selectedCountries: Item[] = [];
    selectedCampaignApplications: Item[] = [];

    campaignTabs: Item[];

    siteId: number;

    searchedKeyword = '';
    searchedCampaignCategories = '';
    searchedCampaignTypes = '';
    searchedCountries = '';
    searchedCampaignApplications = '';

    selectedTabCount: number | string = '0';
    campaignTabName = campaignTabName;

    tab: string;
    campaignSearchCondition: CampaignSearchCondition = new CampaignSearchCondition();
    navIsFixed = false;
    position = 0;
    lastScrollTop = 0;
    childComponent;
    selectCountCampaignSummaries$ = this.store.select( selectCountCampaignSummaries );
    selectIsLoading$ = this.store.select( selectIsLoading );
    selectIsFailed$ = this.store.select( selectIsFailed );
    routeQueryParams$ = this.route.queryParams;
    subscriptions: Subscription[] = [];
    currencyCode: string;

    constructor(
        private siteService: SiteService,
        protected campaignTabService: CampaignTabService,
        protected localStorageService: LocalStorageService,
        private store: Store<AppState>,
        private router: Router,
        private route: ActivatedRoute,
        private cdr: ChangeDetectorRef,
    ) {
        super( campaignTabService, localStorageService );
        if ( this.localStorageService.getStringItem( isSiteChange ) ) {
            this.localStorageService.removeItem( isSiteChange );
            const tab = this.getCurrentTab();
            this.router.navigate( [`/dashboard/sites/campaigns/listing/${tab.toLowerCase()}`] );
        }
    }

    ngOnInit() {
        this.siteId = this.siteService.getCurrentSiteId();
        this.setCurrency();
        this.countCampaignSummary();
        this.handleCountAfterCalledSuccess();
        this.handleQueryParams();
        this.handleStatuses();
    }

    ngAfterViewChecked() {
        if ( !this.childComponent.searchComponent ) {
            this.childComponent.searchComponent = this.searchComponent;
        }
    }

    ngOnDestroy() {
        this.subscriptions.forEach( subscription => subscription.unsubscribe() );
    }

    handleCountAfterCalledSuccess() {
        this.subscriptions.push(this.selectCountCampaignSummaries$.subscribe( ( campaignCount: CampaignCount ) => {
            this.campaignCount = campaignCount;
            this.createCampaignTabItems();
            this.setCurrentTabCount( this.selectedTabName );
            if ( this.selectedTabCount === 0 ) {
                this.navigateToFirstTab();
            }
        } ));
    }

    handleStatuses( ) {
        this.subscriptions.push(this.selectIsLoading$.subscribe( ( isLoading: boolean ) => {
            this.isLoading = isLoading;
            this.cdr.detectChanges();
        } ));
        this.subscriptions.push(this.selectIsFailed$.subscribe( ( isFailed: boolean ) => {
            this.isFailed = isFailed;
            this.cdr.detectChanges();
        } ) );
    }

    handleQueryParams() {
        this.subscriptions.push( this.routeQueryParams$.subscribe( params => {
            this.searchedKeyword = params['keyword'];
            this.searchedCampaignCategories = params['categories'];
            this.searchedCampaignTypes = params['campaignTypes'];
            this.searchedCountries = params['customerCountries'];
            this.searchedCampaignApplications = params['campaignApplications'];
            this.campaignSearchCondition = new CampaignSearchCondition(
                this.searchedKeyword, this.searchedCampaignCategories,
                this.searchedCampaignTypes, this.searchedCampaignApplications,
                this.searchedCountries );
            this.keyword = this.searchedKeyword || '';
            this.selectedCampaignCategories = this.searchedCampaignCategories ? this.transform( this.searchedCampaignCategories ) : [];
            this.selectedCampaignTypes = this.searchedCampaignTypes ? this.transform( this.searchedCampaignTypes ) : [];
            this.selectedCountries = this.searchedCountries ? this.transform( this.searchedCountries ) : [];
            this.selectedCampaignApplications = this.searchedCampaignApplications ? this.transform( this.searchedCampaignApplications ) : [];
            this.updateAllSelector();
        } ));
    }

    countCampaignSummary() {
        const conditions = new CountCampaignSummariesRequest(
            this.siteId,
            this.searchedKeyword,
            this.searchedCampaignCategories,
            this.searchedCampaignTypes,
            this.searchedCampaignApplications,
            this.searchedCountries );
        this.store.dispatch( countCampaignSummaries( conditions ) );
    }

    getCurrentTab() {
        return this.router.url.split( /[//]+/ ).pop().split( /[/?]+/ ).shift();
    }

    setCurrency(): void {
        this.subscriptions.push(this.store.select(selectPublisherCurrency).subscribe(
            ( currency: string ) => {
                this.currencyCode = currency;
            }
        ));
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
        } ).then( () => {
            this.updateAllSelector();
        } );
    }

    transform( searchedItem: string ) {
        return searchedItem.split( apiParamValueSeparator ).map( element => new Item( '', element ) );
    }

    needReCentralAffiliatedTab() {
        return this.isTutorialActivated() && this.isSmartPhone() && this.getCurrentStep() === this.tutorialStep[this.tutorialStep.tapAffiliated];
    }

    get selectedTabName() {
        const currentTab = this.getCurrentTab();
        return currentTab[0].toUpperCase() + currentTab.substr( 1 ).toLowerCase();
    }

    getRightClassBaseOnLocale() {
        if ( this.needReCentralAffiliatedTab() ) {
            const locale = this.localStorageService.getStringItem( localStorageName.locale );
            return `right-${locale}`;
        }
        return '';
    }

    @HostListener( 'window:scroll', [] )
    onWindowScroll() {
        const panelSelectorElements = document.getElementsByClassName( 'panel-selector' );
        if ( (document.body.scrollTop > this.position && document.body.scrollTop < this.lastScrollTop) ) {
            this.navIsFixed = true;
            document.getElementsByClassName( 'panel-campaign-tab' )[0].classList.add( 'scroll-tab-to-top-msg' );
            panelSelectorElements.length > 0 ? panelSelectorElements[0].classList.add( 'selector-to-top-msg' ) : null;
        } else {
            this.navIsFixed = false;
            document.getElementsByClassName( 'panel-campaign-tab' )[0].classList.remove( 'scroll-tab-to-top-msg' );
            panelSelectorElements.length > 0 ? panelSelectorElements[0].classList.remove( 'selector-to-top-msg' ) : null;
        }
        this.lastScrollTop = document.body.scrollTop;
    }

    activeCampaignSearch( isExpanded: boolean ) {
        this.isSearchingConditionExpanded = isExpanded;
        setTimeout( () => {
            if ( this.tabMessage ) {
                this.position = this.tabMessage.nativeElement.getBoundingClientRect().top;
            }
        }, 100 );
    }

    updateAllSelector( allSelector?: ItemGroup[] ) {
        if ( allSelector ) {
            this.allSelector = allSelector;
        }
        if ( this.allSelector.length > 0
            && (this.selectedCampaignCategories.length > 0
                || this.selectedCampaignTypes.length > 0
                || this.selectedCampaignApplications.length > 0
                || this.selectedCountries.length > 0) ) {
            const selectedSelectors: Item[] = [];
            this.selectedCampaignCategories.concat( this.selectedCampaignTypes )
                .concat( this.selectedCampaignApplications ).concat( this.selectedCountries )
                .forEach( data => {
                    const item = this.allSelector.find( selector => selector.value == data.value );
                    selectedSelectors.push( item );
                } );
            this.childComponent.selectedSelectors = selectedSelectors;
        } else {
            this.childComponent.selectedSelectors = [];
        }
    }

    shareSelectedSelectors( component: BaseCampaignsListingComponent ) {
        this.childComponent = component;
    }

    navigateToFirstTab() {
        if ( this.campaignCount.topCampaignCount + this.campaignCount.featuredCampaignCount + this.campaignCount.fastestGrowingCampaignCount > 0 ) {
            this.navigateCampaignTab( [`/dashboard/sites/campaigns/listing/${campaignTabName.recommended.toLowerCase()}`] );
        } else if ( this.campaignCount.unaffiliatedCampaignCount > 0 ) {
            this.navigateCampaignTab( [`/dashboard/sites/campaigns/listing/${campaignTabName.available.toLowerCase()}`] );
        } else if ( this.campaignCount.appliedCampaignCount > 0 ) {
            this.navigateCampaignTab( [`/dashboard/sites/campaigns/listing/${campaignTabName.applied.toLowerCase()}`] );
        } else if ( this.campaignCount.affiliatedCampaignCount > 0 ) {
            this.navigateCampaignTab( [`/dashboard/sites/campaigns/listing/${campaignTabName.affiliated.toLowerCase()}`] );
        } else if ( this.campaignCount.rejectedCampaignCount > 0 ) {
            this.navigateCampaignTab( [`/dashboard/sites/campaigns/listing/${campaignTabName.rejected.toLowerCase()}`] );
        } else if ( this.campaignCount.pausedCampaignCount > 0 ) {
            this.navigateCampaignTab( [`/dashboard/sites/campaigns/listing/${campaignTabName.paused.toLowerCase()}`] );
        } else if ( this.campaignCount.terminatedCampaignCount > 0 ) {
            this.navigateCampaignTab( [`/dashboard/sites/campaigns/listing/${campaignTabName.terminated.toLowerCase()}`] );
        }
    }
}
