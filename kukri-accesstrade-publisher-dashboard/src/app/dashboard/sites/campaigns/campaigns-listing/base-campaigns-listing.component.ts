import { ActivatedRoute, Params, Router, UrlTree } from '@angular/router';
import { ViewportScroller } from "@angular/common";
import { AfterViewChecked, HostListener, OnInit } from "@angular/core";
import {
    affiliationStatus,
    Campaign,
    CampaignCount,
    campaignDateFormat,
    CampaignGroup,
    CampaignSearchCondition,
    CampaignService,
    CampaignsSearchComponent,
    campaignTabName,
    CreativeService,
    deviceBreakPoints,
    DeviceInfo,
    Item,
    LocalStorageService,
    PopupConfiguration,
    QuickLink,
    SiteService,
    TextLink
} from "../../../../shared";
import {
    TutorialContainingPageBaseComponent
} from "../../../tutorial-containing-page-base";
import {
    detectDeviceInfo
} from '../../../../shared/assets/scripts/device-detector/device-detector';

export class BaseCampaignsListingComponent extends TutorialContainingPageBaseComponent implements OnInit, AfterViewChecked {

    isLoading: boolean;
    isFailed: boolean;

    affiliationStatus: any = affiliationStatus;
    selectedCampaigns = {};
    countSelectedCampaign = 0;
    siteId: number;
    selectedTabName = '';
    hasMultipleCampaignGroup = true;
    campaignTabDescription: string = '';
    recommendedCampaigns: CampaignGroup[] = [];
    campaigns: Campaign[] = [];
    applyingCampaignIds: number[] = [];
    popupConfiguration = new PopupConfiguration();
    isVisibleConfirmPopup: boolean = false;
    readonly noImagePath = 'assets/images/no-image.png';
    secondTabIndex = 1;

    keyword: string;
    selectedCampaignCategories: string;
    selectedCampaignTypes: string;
    selectedCountries: string;
    selectedCampaignApplications: string;
    selectedSelectors: Item[] = [];

    datePipeDateFormat: string = campaignDateFormat;

    readonly maxCampaignBoxWidth = 320;
    readonly preferredCampaignBoxWidthForMobile = window.innerWidth * 0.43;
    campaignBoxWidthForMobile = this.preferredCampaignBoxWidthForMobile < this.maxCampaignBoxWidth ? this.preferredCampaignBoxWidthForMobile : undefined;
    isVisibleAffiliationLinkUrls : boolean;
    campaignId: number;
    campaignName : string;
    quickLink: QuickLink;
    textLinks: TextLink[];
    isFetchingMoreCampaigns: boolean = false;
    lastScrollPosition: number = 0;
    startIndex: number = 0;
    readonly loadMoreCampaignCount = 18;
    totalCampaignCount: number = 0;
    campaignType: string = "";

    recommendedCampaignsCount : number = 0;
    isCampaignNotExist: boolean = false;
    promiseLoadingButton: Promise<boolean> = Promise.resolve(false);
    searchComponent: CampaignsSearchComponent;
    campaignTabName = campaignTabName;
    deviceInfo: DeviceInfo;
    latestCampaigns: Campaign[] = [];
    isForceLoadCampaign: boolean = true;
    constructor( protected campaignService: CampaignService,
                 protected siteService: SiteService,
                 protected route: ActivatedRoute,
                 protected router: Router,
                 protected creativeService: CreativeService,
                 protected localStorageService: LocalStorageService,
                 protected viewportScroller: ViewportScroller ) {
        super( localStorageService );
        this.deviceInfo = detectDeviceInfo();
    }

    ngOnInit() {
        this.siteId = this.siteService.getCurrentSiteId();
        this.applyingCampaignIds = [];
        this.route.queryParams.subscribe( params => {
            this.keyword = params['keyword'];
            this.selectedCampaignCategories = params['categories'];
            this.selectedCampaignTypes = params['campaignTypes'];
            this.selectedCountries = params['customerCountries'];
            this.selectedCampaignApplications = params['campaignApplications'];
            this.selectedCampaigns = {};
            this.countSelectedCampaign = 0;
            this.startIndex = 0;
            this.campaigns = [];
            this.getLatestCampaigns();
            this.loadCampaigns();
            this.countCampaignSummary();
        });
    };

    ngAfterViewChecked() {
        if ( this.checkForceLoadCampaign() && this.isForceLoadCampaign ) {
            this.isFetchingMoreCampaigns = true;
            setTimeout(() => {
                this.loadCampaigns();
                this.isForceLoadCampaign = false;
            }, 1000);
        }
    }

    getLatestCampaigns() {
        this.campaignService.latestCampaigns$.subscribe({
            next: (campaigns: Campaign[]) => {
                this.latestCampaigns = campaigns;
            }
        });
    }

    setLatestCampaigns(campaigns: Campaign[]) {
        campaigns.forEach((campaign: Campaign) => {
            campaign.isLatest = this.latestCampaigns.some((latestCampaign: Campaign) => latestCampaign.id === campaign.id);
        });
    }

    countCampaignSummary() {
            this.campaignService.countCampaignSummaries( this.siteId, this.keyword,
                this.selectedCampaignCategories, this.selectedCampaignTypes,
                this.selectedCampaignApplications, this.selectedCountries )
            .subscribe(
                ( campaignCount: CampaignCount ) => {
                    this.totalCampaignCount = campaignCount[this.campaignType];
                    this.isCampaignNotExist = this.totalCampaignCount == 0;
                },
                error => {
                    this.isFailed = true;
                } );
    }

    loadCampaigns() { }

    countSelectedCheckBox( campaign: Campaign ) {
        if ( this.displayCheckbox( campaign.affiliationStatus ) ) {
            this.selectedCampaigns[campaign.id] = !this.selectedCampaigns[campaign.id];
            this.countSelectedCampaign = Object.keys( this.selectedCampaigns ).filter( key => this.selectedCampaigns[key] ).length;
        }
    }

    displayCheckbox( affiliationStatus: string ) {
        return affiliationStatus == this.affiliationStatus.unaffiliated
                || affiliationStatus == this.affiliationStatus.rejected
                || this.selectedTabName == campaignTabName.available
                || this.selectedTabName == campaignTabName.rejected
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
        if ( this.applyingCampaignIds.indexOf(campaignId) === -1 ) {
            this.applyingCampaignIds.push( campaignId );
        }
        this.setPopupConfiguration();
    }

    setPopupConfiguration() {
        this.popupConfiguration.title = "Confirmation";
        this.popupConfiguration.actionCancellationButtonName = 'No';
        this.popupConfiguration.actionConfirmationButtonName = 'Yes';
        this.popupConfiguration.isActionConfirmationButtonLeft = false;
        this.popupConfiguration.message = "I have read and accepted all promoting conditions of the selected campaigns";
        this.isVisibleConfirmPopup = true;
    }

    confirmPopup( isConfirmedApplication: boolean ) {
        if ( isConfirmedApplication ) {
            this.applyCampaigns();
        } else {
            this.applyingCampaignIds = [];
            this.isVisibleConfirmPopup = false;
        }
    }

    applyCampaigns() {
        this.promiseLoadingButton = new Promise((resolve, reject) => {
            this.campaignService.applyCampaignsAndGetResponseStatus( this.siteId, this.applyingCampaignIds ).subscribe(
                ( responseStatus: number ) => {
                    this.isVisibleConfirmPopup = false;
                    this.router.navigate( [], {
                        queryParams: {
                            keyword: this.keyword,
                            categories: this.selectedCampaignCategories,
                            campaignTypes: this.selectedCampaignTypes,
                            customerCountries: this.selectedCountries,
                            campaignApplications: this.selectedCampaignApplications,
                            dataReload: new Date().getTime()
                        }, replaceUrl: true
                    }).then(()=>{
                        this.applyingCampaignIds = [];
                        resolve(true);
                    });

                },
                error => {
                    this.isVisibleConfirmPopup = false;
                    reject(true);
                }
            );
        });
    }

    isForTutorial( groupName: string, first: boolean ) {
        return false;
    }

    getAffiliationLinks( campaignId: number, campaignName: string ) {
        this.isLoading = true;
        this.campaignId = campaignId;
        this.campaignName = campaignName;
        this.quickLink = new QuickLink();
        this.textLinks = [];
        this.creativeService.getQuickLink( this.siteId, campaignId )
            .subscribe((quickLink: QuickLink) => {
                this.quickLink = quickLink;
                this.getTextLinks(campaignId);
            }, error => {
                this.getTextLinks(campaignId);
                this.enableScrollingForBody();
            });
    }

    getTextLinks(campaignId: number) {
        this.creativeService.listTextLinks( this.siteId, campaignId )
        .subscribe(( textLinks: TextLink[] ) => {
            this.textLinks = textLinks;
            this.isVisibleAffiliationLinkUrls = !!(this.quickLink.affiliateLink ||  this.textLinks.length > 0);
            this.disableScrollingForBody();
            this.isLoading = false;
            if (!this.quickLink.affiliateLink && this.textLinks.length === 0) {
                const url = this.router.createUrlTree( [`/#/dashboard/sites/campaigns/details/${campaignId}/affiliated`],
                    { queryParams: { tabIndex: this.secondTabIndex } } );
                window.open( this.decodeUrlTree( url ), '_blank' );
                return;
            }
        }, error => {
            this.isFailed = true;
            this.isLoading = false;
            this.enableScrollingForBody();
        });
    }

    closeAffiliationLikUrls() {
        this.textLinks = undefined;
        this.quickLink = undefined;
        this.isVisibleAffiliationLinkUrls = false;
        this.enableScrollingForBody();
    }

    @HostListener( 'window:scroll', [] )
    onScroll() {
        const currentScrollPosition: number = this.viewportScroller.getScrollPosition()[1] + window.innerHeight;
        const pageHeight: number = document.getElementsByTagName( 'body' )[0].scrollHeight;
        if ( this.isCampaignStillAvailable() && this.isScrolledToBottom( currentScrollPosition, pageHeight )
            && !this.isFetchingMoreCampaigns ) {
            this.isFetchingMoreCampaigns = true;
            this.loadCampaigns();
        }

        this.lastScrollPosition = currentScrollPosition;
    }

    isScrolledToBottom( currentScrollPosition: number, pageHeight: number ) {
        return this.isScrollingDown( currentScrollPosition ) && (currentScrollPosition * 1.2 ) >= pageHeight;
    }

    isScrollingDown( currentScrollPosition: number ) {
        return this.lastScrollPosition < currentScrollPosition;
    }

    isCampaignStillAvailable() {
        return this.startIndex < this.totalCampaignCount;
    }

    deleteSelector( selector: Item ) {
        const value = selector.value as string;
        if (this.selectedCampaignCategories && this.selectedCampaignCategories.includes( value )) {
            this.selectedCampaignCategories = this.selectedCampaignCategories.split('|').filter(item => item != value).join('|');
        }
        if (this.selectedCampaignTypes && this.selectedCampaignTypes.includes( value )) {
            this.selectedCampaignTypes = this.selectedCampaignTypes.split('|').filter(item => item != value).join('|');
        }
        if (this.selectedCampaignApplications && this.selectedCampaignApplications.includes( value )) {
            this.selectedCampaignApplications = this.selectedCampaignApplications.split('|').filter(item => item != value).join('|');
        }
        if (this.selectedCountries && this.selectedCountries.includes( value )) {
            this.selectedCountries = this.selectedCountries.split('|').filter(item => item != value).join('|');
        }
        const queryParams: Params = { keyword: this.keyword, categories: this.selectedCampaignCategories,
                campaignTypes: this.selectedCampaignTypes, campaignApplications: this.selectedCampaignApplications,
                customerCountries: this.selectedCountries };
        this.navigate(queryParams);
    }

    navigate(queryParams) {
        this.router.navigate([], { relativeTo: this.route, queryParams: queryParams }).then(() => {
            this.searchComponent.campaignSearchCondition = new CampaignSearchCondition(
                    this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes,
                    this.selectedCampaignApplications, this.selectedCountries);
            this.searchComponent.ngOnInit();
        });
    }

    removeDuplicateData(campaigns: Campaign[]): Campaign[] {
        return campaigns.filter((campaign, index, self) => {
            return index === self.findIndex((t) => (
                t.id === campaign.id
            ));
        });
    }

    checkForceLoadCampaign() {
        return  window.innerWidth > deviceBreakPoints.largePC && this.isCampaignStillAvailable();
    }

    private disableScrollingForBody() {
        document.body.classList.add('no-scroll');
    }
    private enableScrollingForBody() {
        document.body.classList.remove('no-scroll');
    }
    private decodeUrlTree( url: UrlTree ) {
        return decodeURIComponent( url.toString() );
    }
}
