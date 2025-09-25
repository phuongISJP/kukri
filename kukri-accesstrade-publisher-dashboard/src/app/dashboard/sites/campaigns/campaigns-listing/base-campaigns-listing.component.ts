import { ActivatedRoute, Params, Router, UrlTree } from '@angular/router';
import { ViewportScroller } from '@angular/common';
import {
    AfterViewChecked,
    AfterViewInit,
    Component,
    HostListener,
    OnDestroy,
    OnInit
} from '@angular/core';
import {
    affiliationStatus,
    ApplyCampaignRequest,
    Campaign,
    CampaignCount,
    campaignDateFormat,
    CampaignGroup,
    campaignGroupName,
    CampaignSearchCondition,
    CampaignService,
    CampaignsSearchComponent,
    campaignTabName,
    campaignSelectorTypes,
    CountCampaignSummariesRequest,
    CreativeService,
    deviceBreakPoints,
    DeviceInfo,
    FindCampaignListRequest,
    Item,
    LocalStorageService,
    PopupConfiguration,
    PublisherAccountService,
    QuickLink,
    SiteService,
    TextLink
} from '../../../../shared';
import {
    TutorialContainingPageBaseComponent
} from '../../../tutorial-containing-page-base';
import { detectDeviceInfo } from '../../../../shared/assets/scripts';
import { Store } from '@ngrx/store';
import { AppState } from '../../../../store/app.state';
import {
    applyCampaign,
    cancelApplyCampaign,
    countCampaignSummaries,
    resetCampaign,
    setLoading
} from '../../../../store/actions/campaigns.actions';
import {
    selectAffiliatedCampaigns,
    selectAppliedCampaigns,
    selectApplyCampaignSuccess,
    selectCountCampaignSummaries,
    selectIsApplyCampaignLoading,
    selectIsFailed,
    selectIsLoading,
    selectIsLoadingMore,
    selectPausedCampaigns,
    selectRecommendedCampaigns,
    selectRejectedCampaigns,
    selectTerminatedCampaigns,
    selectUnaffiliatedCampaigns
} from '../../../../store/selectors/campaigns.selectors';
import { Subscription } from 'rxjs';
import { selectPublisherCurrency } from "../../../../store/selectors/account.selectors";

@Component({
    selector: 'app-base-campaigns-listing',
    templateUrl: './base-campaigns-listing.component.html',
})
export class BaseCampaignsListingComponent extends TutorialContainingPageBaseComponent implements OnInit, OnDestroy, AfterViewInit {

    isLoading: boolean;
    isLoadingMore: boolean;
    isApplyCampaignLoading: boolean;
    isFailed: boolean;

    affiliationStatus: any = affiliationStatus;
    selectedCampaigns = {};
    countSelectedCampaign = 0;
    siteId: number;
    selectedTabName = '';
    hasMultipleCampaignGroup = true;
    campaignTabDescription = '';
    recommendedCampaigns: CampaignGroup[] = [];
    campaigns: Campaign[] = [];
    applyingCampaignIds: number[] = [];
    popupConfiguration = new PopupConfiguration();
    isVisibleConfirmPopup = false;
    readonly noImagePath = 'assets/images/no-image.png';
    secondTabIndex = 1;

    keyword: string;
    selectedCampaignCategories: string;
    selectedCampaignTypes: string;
    selectedCountries: string;
    selectedCampaignApplications: string;
    selectedSelectors: Item[] = [];
    datePipeDateFormat: string = campaignDateFormat;
    isVisibleAffiliationLinkUrls: boolean;
    campaignId: number;
    campaignName: string;
    quickLink: QuickLink;
    textLinks: TextLink[];
    isFetchingMoreCampaigns = false;
    lastScrollPosition = 0;
    loadMoreCampaignCount = 18;
    totalCampaignCount = 0;
    campaignType = '';
    currencyCode: string

    recommendedCampaignsCount = 0;
    isCampaignNotExist = false;
    searchComponent: CampaignsSearchComponent;
    campaignTabName = campaignTabName;
    deviceInfo: DeviceInfo;
    latestCampaigns: Campaign[] = [];
    isForceLoadCampaign = true;
    startIndex = 0;
    conditions: FindCampaignListRequest;
    unaffiliatedCampaigns: Campaign[] = [];
    appliedCampaigns: Campaign[] = [];
    affiliatedCampaigns: Campaign[] = [];
    pausedCampaigns: Campaign[] = [];
    rejectedCampaigns: Campaign[] = [];
    terminatedCampaigns: Campaign[] = [];
    selectCountCampaignSummaries$ = this.store.select( selectCountCampaignSummaries );
    queryParamSubscription$ = this.route.queryParams;
    selectIsLoading$ = this.store.select( selectIsLoading );
    selectIsLoadMore$ = this.store.select( selectIsLoadingMore );
    selectIsFailed$ = this.store.select( selectIsFailed );
    selectApplyCampaignSuccess$ = this.store.select( selectApplyCampaignSuccess );
    selectApplyCampaignLoading$ = this.store.select( selectIsApplyCampaignLoading );
    selectRecommendedCampaigns$ = this.store.select( selectRecommendedCampaigns );
    subscriptions: Subscription[] = [];
    recommendTab = 'recommended';
    publisherCurrency: string;
    appliedIds: number[] = [];
    delayTime = 500;

    campaignSelectors: { selector: any, type: string }[] = [
        { selector: selectUnaffiliatedCampaigns, type: campaignSelectorTypes.unaffiliatedCampaigns },
        { selector: selectAppliedCampaigns, type: campaignSelectorTypes.appliedCampaigns },
        { selector: selectAffiliatedCampaigns, type: campaignSelectorTypes.affiliatedCampaigns },
        { selector: selectPausedCampaigns, type: campaignSelectorTypes.pausedCampaigns },
        { selector: selectRejectedCampaigns, type: campaignSelectorTypes.rejectedCampaigns },
        { selector: selectTerminatedCampaigns, type: campaignSelectorTypes.terminatedCampaigns }
    ];

    private scrollTimeout: any = null;
    private isLoadingMoreCampaigns = false;
    private failedPageAttempts: Set<number> = new Set();
    private maxFailedAttempts = 3;

    constructor( protected campaignService: CampaignService,
                 protected siteService: SiteService,
                 protected route: ActivatedRoute,
                 protected router: Router,
                 protected creativeService: CreativeService,
                 protected localStorageService: LocalStorageService,
                 protected viewportScroller: ViewportScroller,
                 protected store: Store<AppState>,
                 protected publisherAccountService: PublisherAccountService,
    ) {
        super( localStorageService );
        this.deviceInfo = detectDeviceInfo();
    }

    ngOnInit() {
        this.siteId = this.siteService.getCurrentSiteId();
        this.applyingCampaignIds = [];
        this.getLatestCampaigns();
        this.handleQueryParams();
        this.handleRecommendedCampaigns();
        this.handleCampaignsTotalCount();
        this.handleCampaignsSelectors();
        this.handleAfterApplyCampaignSuccess();
        this.handleResponseStatus();
        this.getPublisherCurrency();
    }

    ngAfterViewInit() {
        setTimeout(() => this.autoLoadIfNeeded(), 1000);
    }

    private canLoadMore(): boolean {
        if (!this.conditions) return false;
        
        const currentPage = Math.floor(this.conditions.startIndex / this.loadMoreCampaignCount) + 1;
        const totalFailedAttempts = this.failedPageAttempts.size;
        
        return this.conditions.startIndex < this.totalCampaignCount && 
               !this.isLoadingMoreCampaigns && 
               !this.isFetchingMoreCampaigns && 
               !this.isLoadingMore &&
               totalFailedAttempts < this.maxFailedAttempts;
    }

    private autoLoadIfNeeded(): void {
        if (!this.canLoadMore()) return;
        
        const contentHeight = document.body.scrollHeight;
        const viewportHeight = window.innerHeight;
        
        if (contentHeight < viewportHeight * 2) {
            this.triggerLoadMore();
        }
    }

    ngOnDestroy() {
        this.subscriptions.forEach( subscription => subscription.unsubscribe() );
        
        if ( this.scrollTimeout ) {
            clearTimeout( this.scrollTimeout );
        }
    }

    getPublisherCurrency() {
        this.subscriptions.push( this.store.select( selectPublisherCurrency ).subscribe( currency => {
            this.publisherCurrency = currency;
        } ) );
    }

    handleCampaignsTotalCount() {
        this.selectCountCampaignSummaries$.subscribe( {
            next: ( campaignCount: CampaignCount ) => {
                this.totalCampaignCount = campaignCount[this.campaignType];
                this.isCampaignNotExist = this.totalCampaignCount === 0;
            }
        } );
    }

    handleQueryParams() {
        this.queryParamSubscription$.subscribe( params => {
            this.keyword = params.keyword;
            this.selectedCampaignCategories = params.categories;
            this.selectedCampaignTypes = params.campaignTypes;
            this.selectedCampaignApplications = params.campaignApplications;
            this.selectedCountries = params.customerCountries;
            this.resetAllCampaigns();
            this.conditions = new FindCampaignListRequest(
                this.siteId, this.keyword,
                this.selectedCampaignCategories, this.selectedCampaignTypes,
                this.selectedCampaignApplications, this.selectedCountries,
                this.startIndex, this.loadMoreCampaignCount
            );
            this.loadCampaigns();
            this.countCampaignSummary();
        } );
    }

    handleRecommendedCampaigns() {
        this.subscriptions.push(
            this.selectRecommendedCampaigns$.subscribe( ( response ) => {
                const updatedFeaturedCampaigns = this.setLatestCampaigns( response.featuredCampaigns );
                const updatedTopCampaigns = this.setLatestCampaigns( response.topCampaigns );
                const updatedFastestGrowingCampaigns = this.setLatestCampaigns( response.fastestGrowingCampaigns );

                const campaignGroups = [updatedFeaturedCampaigns, updatedTopCampaigns, updatedFastestGrowingCampaigns];
                this.recommendedCampaignsCount = campaignGroups.reduce( ( count, campaigns ) => count + campaigns.length, 0 );
                this.isCampaignNotExist = this.recommendedCampaignsCount === 0;
                this.recommendedCampaigns = [
                    new CampaignGroup( campaignGroupName.featureCampaign, updatedFeaturedCampaigns ),
                    new CampaignGroup( campaignGroupName.topCampaign, updatedTopCampaigns ),
                    new CampaignGroup( campaignGroupName.fastestCampaign, updatedFastestGrowingCampaigns ),
                ];
            } ),
        );
    }

    handleResponseStatus() {
        this.subscriptions.push(
            this.selectIsLoading$.subscribe( result => this.isLoading = result ),
            this.selectIsLoadMore$.subscribe( result => this.isLoadingMore = result ),
            this.selectApplyCampaignLoading$.subscribe( result => this.isApplyCampaignLoading = result ),
            this.selectIsFailed$.subscribe( result => {
                this.isFailed = result;
                
                // If API failed during loadMore, attempt to continue with next page
                if (result && this.isLoadingMoreCampaigns) {
                    this.handleLoadMoreFailure();
                }
                
                this.isFetchingMoreCampaigns = false;
                this.isLoadingMoreCampaigns = false;
                this.isVisibleConfirmPopup = false;
                this.selectedCampaigns = {};
                this.countSelectedCampaign = 0;
            } ),
        );
    }

    handleCampaignsSelectors() {
        this.subscriptions.push(
            ...this.campaignSelectors.map( selector =>
                this.store.select( selector.selector ).subscribe(
                    ( campaigns: Campaign[] ) => this.setCampaigns( campaigns, selector.type ) )
            ) );
    }

    handleAfterApplyCampaignSuccess() {
        this.subscriptions.push( this.selectApplyCampaignSuccess$.subscribe( campaignIds => {
            this.appliedIds = Array.from( new Set( [...this.appliedIds, ...campaignIds] ) );
            if ( !this.applyingCampaignIds.length ) {
                return;
            }
            this.resetSelectedCampaigns();
            this.countCampaignSummary();
            if ( this.getCurrentTab() === this.recommendTab ) {
                this.updateRecommendedCampaigns( campaignIds );
            } else {
                this.synchronizeCampaignState( campaignIds );
                
                this.totalCampaignCount = Math.max(0, this.totalCampaignCount - campaignIds.length);
            }
            this.applyingCampaignIds = [];
        } ) );
    }

    updateRecommendedCampaigns( campaignIds: number[] ): void {
        this.recommendedCampaigns = this.recommendedCampaigns.map( group => {
            return {
                ...group,
                campaigns: group.campaigns.map( campaign => {
                    if ( campaignIds.includes( campaign.id ) ) {
                        return {
                            ...campaign,
                            affiliationStatus: affiliationStatus.applying,
                            appliedDate: new Date(),
                        };
                    }
                    return campaign;
                } ),
            };
        } );
    }

    getLatestCampaigns() {
        this.campaignService.latestCampaigns$.subscribe( {
            next: ( campaigns: Campaign[] ) => {
                this.latestCampaigns = campaigns;
            }
        } );
    }

    setLatestCampaigns(campaigns: Campaign[]): Campaign[] {
        if (!campaigns || campaigns.length === 0 || this.latestCampaigns.length === 0) {
            return campaigns;
        }
        const latestIds = new Set(this.latestCampaigns.map(c => c.id));
        return campaigns.map(campaign => ({
            ...campaign,
            isLatest: latestIds.has(campaign.id)
        }));
    }

    countCampaignSummary() {
        const conditions = new CountCampaignSummariesRequest(
            this.siteId,
            this.keyword,
            this.selectedCampaignCategories,
            this.selectedCampaignTypes,
            this.selectedCampaignApplications,
            this.selectedCountries );
        this.store.dispatch( countCampaignSummaries( conditions ) );
    }

    loadCampaigns( isLoadingMore?: boolean ) {
    }

    setCampaigns( campaigns: Campaign[], type: string ) {
        
        this.isFetchingMoreCampaigns = false;
        this.isLoadingMoreCampaigns = false;
        
        if ( campaigns.length === 0 ) return;

        let filteredCampaigns = campaigns;
        if (type === campaignSelectorTypes.unaffiliatedCampaigns && this.appliedIds.length > 0) {
            filteredCampaigns = campaigns.filter(campaign => !this.appliedIds.includes(campaign.id));
        }

        const isLoadMoreRequest = this[type].length > 0;
        
        if ( isLoadMoreRequest ) {
            const currentIds = this[type].map( campaign => campaign.id );
            const newCampaigns = filteredCampaigns.filter( newCampaign => !currentIds.includes( newCampaign.id ) );

            if ( newCampaigns.length > 0 ) {
                this[type] = [...this[type], ...newCampaigns];
            }
            
            this.conditions = {
                ...this.conditions,
                startIndex: this.conditions.startIndex + campaigns.length
            };
        } else {
            this[type] = filteredCampaigns;
            this.conditions = {
                ...this.conditions,
                startIndex: campaigns.length
            };
        }
        
        this.startIndex = this.conditions.startIndex;
        
        if (type === campaignSelectorTypes.unaffiliatedCampaigns) {
            this.campaigns = this[type].filter(campaign => !this.appliedIds.includes(campaign.id));
        } else {
            this.campaigns = this[type];
        }

        this.setAppliedCampaigns( this.campaigns );
        this.campaigns = this.setLatestCampaigns( this.campaigns );
        
        setTimeout(() => this.autoLoadIfNeeded(), 500);
    }

    countSelectedCheckBox( campaign: Campaign ) {
        if ( this.displayCheckbox( campaign.affiliationStatus ) ) {
            this.selectedCampaigns[campaign.id] = !this.selectedCampaigns[campaign.id];
            this.countSelectedCampaign = Object.keys( this.selectedCampaigns ).filter( key => this.selectedCampaigns[key] ).length;
        }
    }

    displayCheckbox( affiliationStatusCheck: string ) {
        return affiliationStatusCheck === this.affiliationStatus.unaffiliated
            || affiliationStatusCheck === this.affiliationStatus.rejected
            || this.selectedTabName === campaignTabName.available
            || this.selectedTabName === campaignTabName.rejected;
    }

    confirmApplications() {
        this.applyingCampaignIds =
            Object.keys( this.selectedCampaigns ).filter( key => this.selectedCampaigns[key] )
                .map( campaignId =>
                    Number( campaignId )
                );
        this.setPopupConfiguration();
    }

    confirmApplication( campaignId: number ) {
        if ( this.applyingCampaignIds.indexOf( campaignId ) === -1 ) {
            this.applyingCampaignIds.push( campaignId );
        }
        this.setPopupConfiguration();
    }

    setPopupConfiguration() {
        this.popupConfiguration.title = 'Confirmation';
        this.popupConfiguration.actionCancellationButtonName = 'No';
        this.popupConfiguration.actionConfirmationButtonName = 'Yes';
        this.popupConfiguration.isActionConfirmationButtonLeft = false;
        this.popupConfiguration.message = 'I have read and accepted all promoting conditions of the selected campaigns';
        this.isVisibleConfirmPopup = true;
    }

    confirmPopup( isConfirmedApplication: boolean ) {
        if ( isConfirmedApplication ) {
            this.applyCampaigns();
        } else {
            this.store.dispatch( cancelApplyCampaign() );
            this.applyingCampaignIds = [];
            this.isVisibleConfirmPopup = false;
        }
    }

    applyCampaigns() {
        const payload = new ApplyCampaignRequest( this.siteId, this.applyingCampaignIds );
        this.store.dispatch( applyCampaign( payload ) );
    }

    isForTutorial( groupName: string, first: boolean ) {
        return false;
    }

    getAffiliationLinks( campaignId: number, campaignName: string ) {
        this.store.dispatch( setLoading( { isLoading: true } ) );
        this.campaignId = campaignId;
        this.campaignName = campaignName;
        this.quickLink = new QuickLink();
        this.textLinks = [];
        this.creativeService.getQuickLink( this.siteId, campaignId )
            .subscribe( ( quickLink: QuickLink ) => {
                this.quickLink = quickLink;
                this.getTextLinks( campaignId );
                this.store.dispatch( setLoading( { isLoading: false } ) );
            }, error => {
                this.getTextLinks( campaignId );
                this.enableScrollingForBody();
                this.store.dispatch( setLoading( { isLoading: false } ) );
            } );
    }

    getTextLinks( campaignId: number ) {
        this.creativeService.listTextLinks( this.siteId, campaignId )
            .subscribe( ( textLinks: TextLink[] ) => {
                this.textLinks = textLinks;
                this.isVisibleAffiliationLinkUrls = !!(this.quickLink.affiliateLink || this.textLinks.length > 0);
                this.disableScrollingForBody();
                this.isLoading = false;
                if ( !this.quickLink.affiliateLink && this.textLinks.length === 0 ) {
                    this.enableScrollingForBody();
                    const url = this.router.createUrlTree( [`/#/dashboard/sites/campaigns/details/${campaignId}/affiliated`],
                        { queryParams: { tabIndex: this.secondTabIndex } } );
                    window.open( this.decodeUrlTree( url ), '_blank' );
                    return;
                }
            }, error => {
                this.isFailed = true;
                this.isLoading = false;
                this.enableScrollingForBody();
            } );
    }

    closeAffiliationLikUrls() {
        this.textLinks = undefined;
        this.quickLink = undefined;
        this.isVisibleAffiliationLinkUrls = false;
        this.enableScrollingForBody();
    }

    @HostListener( 'window:scroll', [] )
    onScroll() {
        if (this.scrollTimeout) {
            clearTimeout(this.scrollTimeout);
        }
        
        this.scrollTimeout = setTimeout(() => {
            this.checkScrollForLoadMore();
        }, 200);
    }
    
    private checkScrollForLoadMore(): void {
        if (!this.canLoadMore()) return;
        
        const scrollY = window.pageYOffset || document.documentElement.scrollTop;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        
        const scrollPercentage = (scrollY + windowHeight) / documentHeight;
        
        if (scrollPercentage >= 0.8) {
            this.triggerLoadMore();
        }
    }
    
    private triggerLoadMore(): void {
        const currentPage = this.conditions ? Math.floor(this.conditions.startIndex / this.loadMoreCampaignCount) + 1 : 1;
        
        this.isLoadingMoreCampaigns = true;
        this.isFetchingMoreCampaigns = true;
        this.loadCampaigns(true);
    }
    
    private handleLoadMoreFailure(): void {
        if (!this.conditions) return;
        
        const currentPage = Math.floor(this.conditions.startIndex / this.loadMoreCampaignCount) + 1;
        
        this.failedPageAttempts.add(currentPage);
        
        this.conditions = {
            ...this.conditions,
            startIndex: this.conditions.startIndex + this.loadMoreCampaignCount
        };
        this.startIndex = this.conditions.startIndex;
        
        this.isLoadingMoreCampaigns = false;
        this.isFetchingMoreCampaigns = false;
        
        if (this.canLoadMore()) {
            
            setTimeout(() => {
                if (this.canLoadMore()) {
                    this.triggerLoadMore();
                }
            }, 1000);
        } 
    }


    isCampaignStillAvailable() {
        return this.conditions && this.conditions.startIndex < this.totalCampaignCount;
    }

    deleteSelector( selector: Item ) {
        const value = selector.value as string;
        if ( this.selectedCampaignCategories && this.selectedCampaignCategories.includes( value ) ) {
            this.selectedCampaignCategories = this.selectedCampaignCategories.split( '|' ).filter( item => item != value ).join( '|' );
        }
        if ( this.selectedCampaignTypes && this.selectedCampaignTypes.includes( value ) ) {
            this.selectedCampaignTypes = this.selectedCampaignTypes.split( '|' ).filter( item => item != value ).join( '|' );
        }
        if ( this.selectedCampaignApplications && this.selectedCampaignApplications.includes( value ) ) {
            this.selectedCampaignApplications = this.selectedCampaignApplications.split( '|' ).filter( item => item != value ).join( '|' );
        }
        if ( this.selectedCountries && this.selectedCountries.includes( value ) ) {
            this.selectedCountries = this.selectedCountries.split( '|' ).filter( item => item != value ).join( '|' );
        }
        const queryParams: Params = {
            keyword: this.keyword,
            categories: this.selectedCampaignCategories,
            campaignTypes: this.selectedCampaignTypes,
            campaignApplications: this.selectedCampaignApplications,
            customerCountries: this.selectedCountries
        };
        this.countCampaignSummary();
        this.navigate( queryParams );
    }

    navigate( queryParams: Params ) {
        this.router.navigate( [], {
            relativeTo: this.route,
            queryParams
        } ).then( () => {
            this.searchComponent.campaignSearchCondition = new CampaignSearchCondition(
                this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes,
                this.selectedCampaignApplications, this.selectedCountries );
            this.searchComponent.ngOnInit();
        } );
    }

    removeDuplicateData( campaigns: Campaign[] ): Campaign[] {
        return campaigns.filter( ( campaign, index, self ) => {
            return index === self.findIndex( ( t ) => (
                t.id === campaign.id
            ) );
        } );
    }

    checkForceLoadCampaign() {
        return this.isCampaignStillAvailable();
    }

    getCurrentTab() {
        return this.router.url.split( /[//]+/ ).pop().split( /[/?]+/ ).shift();
    }

    private disableScrollingForBody() {
        document.body.classList.add( 'no-scroll' );
    }

    private enableScrollingForBody() {
        document.body.classList.remove( 'no-scroll' );
    }

    private decodeUrlTree( url: UrlTree ) {
        return decodeURIComponent( url.toString() );
    }

    private resetAllCampaigns() {
        this.startIndex = 0;
        this.campaigns = [];
        this.unaffiliatedCampaigns = [];
        this.appliedCampaigns = [];
        this.affiliatedCampaigns = [];
        this.pausedCampaigns = [];
        this.rejectedCampaigns = [];
        this.terminatedCampaigns = [];
        this.appliedIds = [];
        this.isFetchingMoreCampaigns = false;
        this.isLoadingMoreCampaigns = false;
        
        this.failedPageAttempts.clear();
        
        this.store.dispatch( resetCampaign() );
        this.selectedCampaigns = {};
        this.countSelectedCampaign = 0;
    }

    private resetSelectedCampaigns() {
        this.selectedCampaigns = {};
        this.countSelectedCampaign = 0;
        this.isVisibleConfirmPopup = false;
    }

    private setAppliedCampaigns( campaigns: Campaign[] ): void {
        if ( !campaigns || campaigns.length === 0 ) {
            return;
        }

        const updatedCampaigns = campaigns.map((campaign: Campaign) => ({
            ...campaign,
            isApplied: this.appliedIds.includes(campaign.id)
        }));

        campaigns = updatedCampaigns;
    }


   
    private synchronizeCampaignState(appliedCampaignIds: number[]): void {
        this.unaffiliatedCampaigns = this.unaffiliatedCampaigns.filter(campaign => 
            !appliedCampaignIds.includes(campaign.id)
        );
        
        if (this.selectedTabName === campaignTabName.available) {
            this.campaigns = this.unaffiliatedCampaigns.filter(campaign => 
                !this.appliedIds.includes(campaign.id)
            );
        }
        
        if (this.conditions) {
            this.conditions.startIndex = Math.max(0, this.conditions.startIndex - appliedCampaignIds.length);
            this.startIndex = this.conditions.startIndex;
        }
    }
}
