import { AfterViewChecked, AfterViewInit, Component, ElementRef, HostListener, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Response } from '@angular/http';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { env } from '../../../../../environments/environment';
import {
    affiliationStatus,
    ApplyCampaignRequest,
    Campaign,
    campaignDetailsPath,
    CampaignSearchCondition,
    CampaignService,
    CountryService,
    CreativeService,
    EMPTY,
    FindCampaignListRequest,
    FindCampaignDetailsRequest,
    isSiteChange,
    Item,
    ItemGroup,
    localStorageName,
    LocalStorageService,
    onboardingStatus,
    PopupConfiguration,
    ProductFeed,
    PublisherAccountService,
    QuickLink,
    referralInvitationURLByCountryCode,
    ReferralService,
    ShowCreative,
    SiteService,
    SubId,
    SubIdGroup,
    campaignStatus, PagesService, DeviceService, AlertsService, LocalizationService
} from '../../../../shared';
import {
    TutorialContainingPageBaseComponent
} from "../../../tutorial-containing-page-base";
import { Subscription } from "rxjs/Subscription";
import { MatDialog } from "@angular/material/dialog";
import {
    ReferralCampaignLinkUrlsDialogComponent
} from "../../../../shared/components/referral-campaign-link-urls-dialog";

@Component({
    selector: 'app-campaigns-details',
    templateUrl: './campaigns-details.component.html',
    styleUrls: ['./campaigns-details.component.scss', 'product-feeds-details.scss'],
})
export class CampaignsDetailsComponent extends TutorialContainingPageBaseComponent implements OnInit, AfterViewInit, AfterViewChecked, OnDestroy {
    @ViewChild('campaignDetailsContent', {static: false}) campaignDetailsContent: ElementRef;
    @ViewChild('productFeedDetails', {static: false}) productFeedDetails: ElementRef;
    @ViewChild('backToAffiliate', {static: false}) backToAffiliate: ElementRef;
    @ViewChild('affiliateLinkBlock', {static: false}) affiliateLinkBlock: ElementRef;
    @ViewChild('linkBlock', {static: false}) linkBlock: ElementRef;

    isLoading = false;
    isFailed = false;

    noImagePath = 'assets/images/no-image.png';
    selectedTab: number;
    affiliationStatuses: any = affiliationStatus;
    datePipeDateFormat = 'MMM DD, YYYY';
    campaignStatus: any = campaignStatus;

    campaign: Campaign;
    quickLink: QuickLink;
    quickLinkUrl: string;
    subIdsString: string;
    subIds: SubId[];
    siteId: number;
    urlsShowing: string[] = [];

    originTab = '';
    campaignId: number;
    conditions: FindCampaignDetailsRequest;

    isQuickLinkAvailable: boolean;

    isReferralCampaign = false;
    publisherInvitationLinkUrl: string;
    influencerInvitationLinkUrl: string;
    isEnabledInfluencerReferral: boolean;
    referralLinkClassName = '';
    heightForTwoUrls = '';

    applyingCampaignIds: number[] = [];
    popupConfiguration = new PopupConfiguration();
    tutorialApplyCampaignDonePopupConfiguration = new PopupConfiguration();
    tutorialAffiliatedDonePopupConfiguration = new PopupConfiguration();
    isVisibleTutorialCopiedAffiliationDone = false;
    isVisibleTutorialAppliedCampaignDone = false;
    isVisibleConfirmPopup = false;

    similarCategory: string;
    similarCategoryValue: string;
    campaigns: Campaign[] = [];
    similarCategoryCampaigns: Campaign[] = [];

    creative: ShowCreative;
    isCreativeVisible: boolean;
    campaignSearchCondition: CampaignSearchCondition = new CampaignSearchCondition();
    readonly defaultStartIndex: number = 0;
    readonly defaultCampaignCount = 18;
    selectedProductFeed: ProductFeed = new ProductFeed();
    alertProductFeedCopiedSwitch: boolean;
    readonly linkBlockPadding = 32;
    readonly linkBlockPaddingMobile = 0.7;
    readonly mobileWidth = 480;

    protected readonly campaignDetailsPath = campaignDetailsPath;

    isMobile = false;
    private isMobileSubscription: Subscription;

    constructor( protected route: ActivatedRoute,
                 protected campaignService: CampaignService,
                 protected siteService: SiteService,
                 protected creativeService: CreativeService,
                 protected ngNavigatorShareService: NgNavigatorShareService,
                 protected router: Router,
                 protected localStorageService: LocalStorageService,
                 protected publisherAccountService: PublisherAccountService,
                 protected countryService: CountryService,
                 protected referralService: ReferralService,
                 protected pagesService: PagesService,
                 protected deviceService: DeviceService,
                 protected alertService: AlertsService,
                 protected localizationService: LocalizationService,
                 protected dialog: MatDialog,
                 ) {
        super( localStorageService );
        if ( this.localStorageService.getStringItem( isSiteChange ) ) {
            this.localStorageService.removeItem( isSiteChange );
            this.router.navigate( [this.router.url.split( '?' )[0]] );
        }
        this.pagesService.pageTitle.next( 'Campaign Details' );
    }

    ngOnInit() {
        this.isLoading = true;
        this.siteId = this.siteService.getCurrentSiteId();
        this.siteService.listSubIds(this.siteId).subscribe((subIdGroup: SubIdGroup) => {
            this.subIds = subIdGroup.subIds;
            this.localStorageService.setItem(localStorageName.subIds, JSON.stringify(this.subIds));
            if (this.subIds && this.subIds.length > 0) {
                this.subIdsString = this.subIds.map(subId => subId.name + '=' + subId.value).join('&');
            }
        });

        this.route.params.subscribe(params => {
            this.campaignId = params['id'];
            let originListTab = params['originListTab'];
            this.originTab = originListTab ? originListTab : 'Recommended';
            let selectedTabIndex = params['tabIndex'];
            this.selectedTab = selectedTabIndex ? selectedTabIndex : 0;
            if (this.campaignId) {
                this.setQueryParameters();
                const currentSiteId = this.siteService.getCurrentSiteId();
                this.conditions = new FindCampaignDetailsRequest(this.campaignId, currentSiteId);
                this.campaignService.getCampaignDetails(this.conditions)
                    .subscribe((campaign: Campaign) => {
                        this.campaign = campaign;
                        this.isLoading = false;
                        this.findSimilarCategoryCampaigns(campaign.categories);
                        this.isReferralCampaign = campaign.isReferralCampaign;
                        if (this.isReferralCampaign) {
                            this.findReferralLinks();
                        }
                        if (campaign.affiliationStatus === affiliationStatus.approved && !this.isReferralCampaign) {
                            this.isLoading = true;
                            this.creativeService.listCreativeAvailabilities(currentSiteId, this.campaign.id)
                                .subscribe((item: Campaign) => {
                                    this.isQuickLinkAvailable = item.quickLinkAvailable;
                                    if (this.isQuickLinkAvailable) {
                                        this.creativeService.getQuickLink(currentSiteId, this.campaignId)
                                            .subscribe((quickLink: QuickLink) => {
                                                this.quickLink = quickLink;
                                                this.quickLinkUrl = quickLink.affiliateLink;
                                                this.isLoading = false;
                                            }, error => {
                                                this.isFailed = true;
                                                this.isLoading = false;
                                            });
                                    } else {
                                        this.isLoading = false;
                                    }
                                });
                        }
                    }, error => {
                        this.isFailed = true;
                        this.isLoading = false;
                    });
            }
        });
    }

    @HostListener('copy', ['$event'])
    onCopy(event: ClipboardEvent) {
        const clipboardData = event.target as HTMLElement;
        const isLinkCopied = (clipboardData.title === this.publisherInvitationLinkUrl || clipboardData.title === this.influencerInvitationLinkUrl);
        if (isLinkCopied) {
            this.onCopyReferralLink(true);
        }
    }

    ngAfterViewChecked() {
        if (this.affiliateLinkBlock && this.linkBlock) {
            const blockWidth = this.affiliateLinkBlock.nativeElement.offsetWidth;
            const isMobile = window.innerWidth < this.mobileWidth;
            this.linkBlock.nativeElement.style.width = blockWidth - this.linkBlockPadding + 'px';
            if (isMobile) {
                this.linkBlock.nativeElement.style.width = blockWidth * this.linkBlockPaddingMobile + 'px';
            }
        }
    }

    ngAfterViewInit() {
        this.creativeService.selectedProductFeed$.subscribe(productFeed => {
            if (productFeed) {
                this.selectedProductFeed = productFeed;
                this.showProductFeedDetail();
            }
        });
        this.isMobileSubscription = this.deviceService.isMobile$.subscribe(isMobile => {
            this.isMobile = isMobile;
        });
    }

    ngOnDestroy() {
        if (this.isMobileSubscription) {
            this.isMobileSubscription.unsubscribe();
        }
    }

    showProductFeedDetail() {
        if (!this.campaignDetailsContent || !this.productFeedDetails) return;
        const campaignDetailElement = this.campaignDetailsContent.nativeElement;
        const productFeedDetailElement = this.productFeedDetails.nativeElement;
        if (campaignDetailElement && productFeedDetailElement) {
            campaignDetailElement.classList.add('hidden');
            productFeedDetailElement.classList.remove('hidden');
        }
    }

    hideProductFeedDetail() {
        if (!this.campaignDetailsContent || !this.productFeedDetails) return;
        const campaignDetailElement = this.campaignDetailsContent.nativeElement;
        const productFeedDetailElement = this.productFeedDetails.nativeElement;
        if (campaignDetailElement && productFeedDetailElement) {
            campaignDetailElement.classList.remove('hidden');
            productFeedDetailElement.classList.add('hidden');
        }
    }

    findReferralLinks() {
        forkJoin([
            this.countryService.getPublisherCountryCode(),
            this.publisherAccountService.getHashedPublisherId(),
            this.campaignService.isEnabledInfluencerReferral(this.campaignId)])
            .subscribe(data => {
                this.publisherInvitationLinkUrl = this.generatePublisherInvitationLinkUrl(
                    data[0].toLowerCase(), encodeURIComponent(data[1]));
                this.isEnabledInfluencerReferral = data[2];
                if (this.isEnabledInfluencerReferral) {
                    this.influencerInvitationLinkUrl = this.generateInfluencerInvitationLinkUrl(
                        data[0].toLowerCase(), encodeURIComponent(data[1]));
                    this.referralLinkClassName = 'referral-links';
                    this.heightForTwoUrls = 'campaign-header-height-for-Urls';
                }
                this.isLoading = false;
            }, error => {
                this.isLoading = false;
            });
    }

    onCopyLink(isCopied: boolean) {
        if (isCopied) {
            this.alertService.showSuccess(this.localizationService.localize('Affiliate link is copied'), this.quickLinkUrl);
        }
    }
    onCopyProductFeedLink($event: boolean) {
        if ($event) {
            const message = this.localizationService.localize('show_product_feed_alert_success');
            this.alertService.showSuccess(message, this.selectedProductFeed.baseUrl);
        }
    }

    onCopyReferralLink( isCopied: boolean ) {
        if ( isCopied ) {
            this.referralService.upsertReferral().subscribe( () => {
                this.alertService.showSuccess(this.localizationService.localize('Affiliate link is copied'));
            }, error => {
                this.alertService.showError(`${this.localizationService.localize('Failed to show/copy the invitation URL')} ${this.localizationService.localize('Please try again.')}`);
            } );
        }
    }

    onOpenReferralCampaignLinkUrlsDialog() {
        const dialogConfig = {
            data: {
                publisherInvitationLinkUrl: this.publisherInvitationLinkUrl,
                influencerInvitationLinkUrl: this.influencerInvitationLinkUrl,
                isEnabledInfluencerReferral: this.isEnabledInfluencerReferral,
            },
            width: '50%',
            maxHeight: '60%',
            ...(this.isMobile && {
                width: '100%',
                height: '100%',
                maxWidth: '100%',
                maxHeight: '100%',
                borderRadius: 0,
            })
        };
        this.dialog.open(ReferralCampaignLinkUrlsDialogComponent, dialogConfig);
    }

    share(affiliateLink: string) {
        this.ngNavigatorShareService.share({
            title: '',
            url: affiliateLink,
            files: []
        }).then(() => {
            return;
        }).catch((error) => {
            console.log('Error occurs while sharing in: ' + error);
        });

    }

    confirmApplication(campaignId: number) {
        if (this.applyingCampaignIds.indexOf(campaignId) === -1) {
            this.applyingCampaignIds.push(campaignId);
        }
        this.setPopupConfiguration();
    }

    setPopupConfiguration() {
        this.popupConfiguration.title = 'Confirmation';
        this.popupConfiguration.actionCancellationButtonName = 'No';
        this.popupConfiguration.actionConfirmationButtonName = 'Yes, I accept';
        this.popupConfiguration.isActionConfirmationButtonLeft = false;
        this.popupConfiguration.message = 'Do you accept all terms and conditions for the promotion of selected campaigns?';
        this.isVisibleConfirmPopup = true;
    }

    confirmPopup(isConfirmedApplication: boolean) {
        this.isVisibleConfirmPopup = false;
        if (isConfirmedApplication) {
            this.applyCampaigns();
            this.showApplyCampaignDonePopUp();
        } else {
            this.applyingCampaignIds = [];
            this.isVisibleConfirmPopup = false;
        }
    }

    applyCampaigns() {
        this.isVisibleConfirmPopup = false;
        this.isLoading = true;
        this.campaignService.applyCampaignsAndGetResponseStatus(
            new ApplyCampaignRequest( this.siteService.getCurrentSiteId(),
                this.applyingCampaignIds ) ).subscribe(
            ( responseStatus: number ) => {
                this.isLoading = false;
                this.ngOnInit();
            },
            ( error: Response ) => {
                this.isLoading = false;
                this.isFailed = true;
            }
        );
    }

    findSimilarCategoryCampaigns( categories: ItemGroup[] ) {
        if ( categories && categories.length > 0 ) {
            this.isLoading = true;
            this.similarCategory = categories[0].name;
            this.similarCategoryValue = categories[0].value.toString();
            const conditions = new FindCampaignListRequest(
                this.siteService.getCurrentSiteId(),
                '', this.similarCategoryValue, '', '', '', this.defaultStartIndex,
                this.defaultCampaignCount
            );
            this.campaignService.listUnaffiliatedCampaigns( conditions )
                .subscribe( campaigns => {
                        this.campaigns = this.campaigns.concat( campaigns );
                        this.campaigns = this.campaigns.filter( campaign => campaign.id !== this.campaign.id );
                        this.createSimilarCategoryCampaignsBy( this.campaigns );
                        this.isFailed = false;
                        this.isLoading = false;
                    },
                    error => {
                        this.isFailed = true;
                        this.isLoading = false;
                    } );
        }
    }

    createSimilarCategoryCampaignsBy(campaigns: Campaign[]) {
        this.similarCategoryCampaigns = campaigns.sort(() => Math.random() - 0.5).slice(0, 5);
    }

    showDetails(creative: ShowCreative) {
        this.isCreativeVisible = true;
        this.creative = creative;
    }

    hideCreativeDetails(selectedTabIndex: number) {
        this.selectedTab = selectedTabIndex;
        this.isCreativeVisible = false;
    }

    showFinishedAffiliationPopUp() {
        if (this.isTutorialActivated() && this.getCurrentStep() === this.tutorialStep[this.tutorialStep.tapGetAffiliationLinkEnd]) {
            this.tutorialAffiliatedDonePopupConfiguration.title = 'Confirmation';
            this.tutorialAffiliatedDonePopupConfiguration.actionConfirmationButtonName = 'Yes';
            this.tutorialAffiliatedDonePopupConfiguration.actionConfirmationButtonClass = 'completed-copy-link';
            this.tutorialAffiliatedDonePopupConfiguration.messages = [];
            this.tutorialAffiliatedDonePopupConfiguration.messages[0] = 'You got the affiliate link to promote the campaign on your website.';
            this.tutorialAffiliatedDonePopupConfiguration.messages[1] = 'Please add it to your site and lead site visitors to click and purchase on merchant site.';
            this.isVisibleTutorialCopiedAffiliationDone = true;
        }
    }

    closeFinishedAffiliationPopUp() {
        this.isVisibleTutorialCopiedAffiliationDone = false;
        this.handleGetAnAffiliateLinkPopupResult();
    }

    showApplyCampaignDonePopUp() {
        if (this.isTutorialActivated() && this.getCurrentStep() === this.tutorialStep[this.tutorialStep.tapYes]) {
            this.tutorialApplyCampaignDonePopupConfiguration.title = 'Congratulations!';
            this.tutorialApplyCampaignDonePopupConfiguration.actionConfirmationButtonName = 'Yes';
            this.tutorialApplyCampaignDonePopupConfiguration.messages = [];
            this.tutorialApplyCampaignDonePopupConfiguration.messages[0] = 'You have been affiliated with your first campaign';
            this.isVisibleTutorialAppliedCampaignDone = true;
        }
    }

    closeApplyCampaignDonePopUp() {
        this.isVisibleTutorialAppliedCampaignDone = false;
        this.router.navigate(['/dashboard']);
    }

    handleGetAnAffiliateLinkPopupResult(): void {
        this.publisherAccountService.updateOnboardingStatus(onboardingStatus.taskCompleted).subscribe(() => {
            this.isLoading = false;
            this.endApplyCampaignTutorial();
            this.router.navigate(['/dashboard']);
        });
    }

    setQueryParameters() {
        this.route.queryParams.subscribe(params => {
            this.campaignSearchCondition = new CampaignSearchCondition(params['keyword'],
                params['categories'], params['campaignTypes'], params['campaignApplications'],
                params['customerCountries']);
        });
    }

    isProductionGlobalDashboard(): boolean {
        return env.isProductionGlobalDashboard;
    }

    getCurrentUrl() {
        const port: string = window.location.port;
        return document.location.protocol + '//' + window.location.hostname + (port ? ':' + port : '');
    }

    isCountrySelectionEnabled(): boolean {
        return env.isCountrySelectionEnabled;
    }

    appendParameters(countryCode: string, encodedHashedPublisherId: string) {
        let countryParameter: string = EMPTY;
        if (this.isCountrySelectionEnabled()) {
            countryParameter = 'country=' + countryCode.toLowerCase() + '&';
        }
        return countryParameter + 'referral_id=' + encodedHashedPublisherId;
    }

    generatePublisherInvitationLinkUrl(countryCode: string, encodedHashedPublisherId: string) {
        let referralInvitationURL: string;
        if (this.isProductionGlobalDashboard()) {
            const countryReferralInvitationURL: Item = referralInvitationURLByCountryCode.find(item => item.name === countryCode);
            referralInvitationURL = countryReferralInvitationURL.value.toString();
        } else {
            referralInvitationURL = this.getCurrentUrl();
        }
        return referralInvitationURL + '/#/sign-up?' + this.appendParameters(countryCode, encodedHashedPublisherId);
    }

    getInfluencerDashboardUrl() {
        return env.influencerDashboardUrl;
    }

    appendParametersForInfluencerReferral(countryCode: string, encodedHashedPublisherId: string) {
        return 'country=' + countryCode.toLowerCase() + '&' + 'referral_id=' + encodedHashedPublisherId;
    }

    generateInfluencerInvitationLinkUrl(countryCode: string, encodedHashedPublisherId: string) {
        return this.getInfluencerDashboardUrl() + '/#/sign-in?' + this.appendParametersForInfluencerReferral(countryCode, encodedHashedPublisherId);
    }
}
