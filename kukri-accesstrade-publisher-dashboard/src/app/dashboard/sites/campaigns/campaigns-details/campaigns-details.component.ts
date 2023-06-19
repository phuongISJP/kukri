import { Component } from '@angular/core';
import { Response } from "@angular/http";
import { ActivatedRoute, Router } from '@angular/router';
import { env } from '../../../../../environments/environment';
import {
    affiliationStatus,
    EMPTY,
    isSiteChange,
    onboardingStatus,
    referralInvitationURLByCountryCode
} from '../../../../shared/constants';
import {
    Campaign,
    CampaignSearchCondition,
    Item,
    ItemGroup,
    PopupConfiguration,
    QuickLink,
    ShowCreative
} from '../../../../shared/models';
import {
    CampaignService,
    CountryService,
    CreativeService,
    LocalStorageService,
    PublisherAccountService,
    SiteService
} from '../../../../shared/services';
import { TutorialContainingPageBaseComponent } from "../../../tutorial-containing-page-base/tutorial-containing-page-base.component";
import { NgNavigatorShareService } from 'ng-navigator-share';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'app-campaigns-details',
    templateUrl: './campaigns-details.component.html',
    styleUrls: ['./campaigns-details.component.scss'],
})
export class CampaignsDetailsComponent extends TutorialContainingPageBaseComponent {

    isLoading: boolean = false;
    isFailed: boolean = false;

    noImagePath = 'assets/images/no-image.png';
    selectedTab: number;
    affiliationStatuses: any = affiliationStatus;
    datePipeDateFormat: string = 'MMM DD, YYYY';

    campaign: Campaign;
    quickLink: QuickLink;
    quickLinkUrl: string;

    originTab: string = '';
    campaignId: number;

    isQuickLinkAvailable: boolean;

    isReferralCampaign: boolean = false;
    publisherInvitationLinkUrl: string;
    influencerInvitationLinkUrl: string;
    isEnabledInfluencerReferral: boolean;
    referralLinkClassName:string = '';
    heightForTwoUrls: string = '';

    applyingCampaignIds: number[] = [];
    alertCopiedLink: boolean;
    popupConfiguration = new PopupConfiguration();
    tutorialApplyCampaignDonePopupConfiguration = new PopupConfiguration();
    tutorialAffiliatedDonePopupConfiguration = new PopupConfiguration();
    isVisibleTutorialCopiedAffiliationDone: boolean = false;
    isVisibleTutorialAppliedCampaignDone: boolean = false;
    isVisibleConfirmPopup: boolean = false;

    similarCategory: string;
    similarCategoryValue;
    campaigns: Campaign[] = [];
    similarCategoryCampaigns: Campaign[] = [];

    creative: ShowCreative;
    isCreativeVisible: boolean;
    campaignSearchCondition: CampaignSearchCondition = new CampaignSearchCondition();
    readonly defaultStartIndex: number = 0;
    readonly defaultCampaignCount = 18;

    constructor( protected route: ActivatedRoute,
                 protected campaignService: CampaignService,
                 protected siteService: SiteService,
                 protected creativeService: CreativeService,
                 protected ngNavigatorShareService: NgNavigatorShareService,
                 protected router: Router,
                 protected localStorageService: LocalStorageService,
                 protected publisherAccountService : PublisherAccountService,
                 protected countryService: CountryService) {
        super( localStorageService );
        if ( this.localStorageService.getStringItem( isSiteChange ) ) {
            this.localStorageService.removeItem( isSiteChange );
            this.router.navigate( [this.router.url.split( '?' )[0]] );
        }
    }

    ngOnInit() {
        this.isLoading = true;
        this.route.params.subscribe( params => {
            this.campaignId = params['id'];
            let originListTab = params['originListTab'];
            this.originTab = originListTab ? originListTab : 'Recommended';
            let selectedTabIndex = params['tabIndex'];
            this.selectedTab = selectedTabIndex ? selectedTabIndex : 0;
            if ( this.campaignId ) {
                this.setQueryParameters();
                const currentSiteId = this.siteService.getCurrentSiteId();
                this.campaignService.getCampaignDetails( currentSiteId, this.campaignId )
                    .subscribe(( campaign: Campaign ) => {
                        this.campaign = campaign;
                        this.isLoading = false;
                        this.findSimilarCategoryCampaigns(campaign.categories);
                        this.isReferralCampaign = campaign.isReferralCampaign;
                        if (this.isReferralCampaign) {
                            this.findReferralLinks();
                        }
                        if ( campaign.affiliationStatus == affiliationStatus.approved && !this.isReferralCampaign) {
                            this.isLoading = true;
                            this.creativeService.listCreativeAvailabilities( currentSiteId, this.campaign.id )
                                .subscribe(( campaign: Campaign ) => {
                                    this.isQuickLinkAvailable = campaign.quickLinkAvailable;
                                    if ( this.isQuickLinkAvailable ) {
                                        this.creativeService.getQuickLink( currentSiteId, this.campaignId )
                                            .subscribe(( quickLink: QuickLink ) => {
                                                this.quickLink = quickLink;
                                                this.quickLinkUrl = quickLink.affiliateLink;
                                                this.isLoading = false;
                                            }, error => {
                                                this.isFailed = true;
                                                this.isLoading = false;
                                            });
                                    } else{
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

    findReferralLinks() {
        forkJoin( [
            this.countryService.getPublisherCountryCode(),
            this.publisherAccountService.getHashedPublisherId(),
            this.campaignService.isEnabledInfluencerReferral(this.campaignId) ] )
                .subscribe( data => {
                    this.publisherInvitationLinkUrl = this.generatePublisherInvitationLinkUrl(
                            data[0].toLowerCase(), encodeURIComponent( data[1] ) );
                    this.isEnabledInfluencerReferral = data[2];
                    if (this.isEnabledInfluencerReferral) { 
                        this.influencerInvitationLinkUrl = this.generateInfluencerInvitationLinkUrl(
                                data[0].toLowerCase(), encodeURIComponent( data[1] ) );
                        this.referralLinkClassName = 'referral-links';
                        this.heightForTwoUrls = 'campaign-header-height-for-Urls';
                    }
                    this.isLoading = false;
                }, error => {
                    this.isLoading = false;
                } );
    }

    onCopyLink( isCopied: boolean ) {
        if ( isCopied ) {
            this.alertCopiedLink = !this.alertCopiedLink;
        }
    }

    share( affiliateLink: string ) {
        this.ngNavigatorShareService.share( {
            title: '',
            url: affiliateLink,
            files: []
        }).then(() => {
            return;
        }).catch(( error ) => {
            console.log( 'Error occurs while sharing in: ' + error );
        });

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
        this.popupConfiguration.actionConfirmationButtonName = 'Yes, I accept';
        this.popupConfiguration.isActionConfirmationButtonLeft = false;
        this.popupConfiguration.message = "Do you accept all terms and conditions for the promotion of selected campaigns?";
        this.isVisibleConfirmPopup = true;
    }

    confirmPopup( isConfirmedApplication: boolean ) {
        this.isVisibleConfirmPopup = false;
        if ( isConfirmedApplication ) {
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
        this.campaignService.applyCampaignsAndGetResponseStatus( this.siteService.getCurrentSiteId(), this.applyingCampaignIds ).subscribe(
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
            this.campaignService.listUnaffiliatedCampaigns( this.siteService.getCurrentSiteId(),
                    '', this.similarCategoryValue, '', '', '', this.defaultStartIndex,
                    this.defaultCampaignCount )
                .subscribe( campaigns => {
                    this.campaigns = this.campaigns.concat( campaigns );
                    this.campaigns = this.campaigns.filter( campiagn => campiagn.id != this.campaign.id );
                    this.createSimilarCategoryCampaignsBy( this.campaigns );
                    this.isFailed = false;
                    this.isLoading = false;
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                });
        }
    }

    createSimilarCategoryCampaignsBy( campaigns: Campaign[] ) {
        this.similarCategoryCampaigns = campaigns.sort(() => Math.random() - 0.5 ).slice( 0, 5 );
    }

    showDetails( creative: ShowCreative ) {
        this.isCreativeVisible = true;
        this.creative = creative;
    }

    hideCreativeDetails( selectedTabIndex: number ) {
        this.selectedTab = selectedTabIndex;
        this.isCreativeVisible = false;
    }

    showFinishedAffiliationPopUp() {
        if ( this.isTutorialActivated() && this.getCurrentStep() == this.tutorialStep[this.tutorialStep.tapGetAffiliationLinkEnd] ) {
            this.tutorialAffiliatedDonePopupConfiguration.title = "Confirmation";
            this.tutorialAffiliatedDonePopupConfiguration.actionConfirmationButtonName = 'Yes';
            this.tutorialAffiliatedDonePopupConfiguration.messages = [];
            this.tutorialAffiliatedDonePopupConfiguration.messages[0] = "You got the affiliate link to promote the campaign on your website.";
            this.tutorialAffiliatedDonePopupConfiguration.messages[1] = "Please add it to your site and lead site visitors to click and purchase on merchant site.";
            this.isVisibleTutorialCopiedAffiliationDone = true;
        }
    }

    closeFinishedAffiliationPopUp() {
        this.isVisibleTutorialCopiedAffiliationDone = false;
        this.handleGetAnAffiliateLinkPopupResult();
    }

    showApplyCampaignDonePopUp() {
        if ( this.isTutorialActivated() && this.getCurrentStep() == this.tutorialStep[this.tutorialStep.tapYes] ) {
            this.tutorialApplyCampaignDonePopupConfiguration.title = "Congratulations!";
            this.tutorialApplyCampaignDonePopupConfiguration.actionConfirmationButtonName = 'Yes';
            this.tutorialApplyCampaignDonePopupConfiguration.messages = [];
            this.tutorialApplyCampaignDonePopupConfiguration.messages[0] = "You have been affiliated with your first campaign";
            this.isVisibleTutorialAppliedCampaignDone = true;
        }
    }

    closeApplyCampaignDonePopUp() {
        this.isVisibleTutorialAppliedCampaignDone = false;
        this.router.navigate( ['/dashboard'] );
    }

    handleGetAnAffiliateLinkPopupResult( ): void {
        this.publisherAccountService.updateOnboardingStatus( onboardingStatus.taskCompleted ).subscribe(()=>{
            this.isLoading = false;
            this.endApplyCampaignTutorial();
            this.router.navigate( ['/dashboard'] );
        });
    }

    setQueryParameters(){
        this.route.queryParams.subscribe( params => {
            this.campaignSearchCondition = new CampaignSearchCondition( params['keyword'],
                    params['categories'], params['campaignTypes'], params['campaignApplications'],
                    params['customerCountries'] );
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

    appendParameters(countryCode: String, encodedHashedPublisherId: string) {
        let countryParameter: string = EMPTY;
        if (this.isCountrySelectionEnabled()) {
            countryParameter = "country=" + countryCode.toLowerCase() + "&";
        }
        return countryParameter + "referral_id=" + encodedHashedPublisherId;
    }

    generatePublisherInvitationLinkUrl(countryCode: String, encodedHashedPublisherId: string) {
        let referralInvitationURL: string = EMPTY;
        if ( this.isProductionGlobalDashboard() ) {
            let countryReferralInvitationURL: Item = referralInvitationURLByCountryCode.find( item => item.name === countryCode );
            referralInvitationURL = countryReferralInvitationURL.value.toString();
        } else{
            referralInvitationURL = this.getCurrentUrl();
        }
        return referralInvitationURL + "/#/sign-up?" + this.appendParameters(countryCode, encodedHashedPublisherId);
    }

    getInfluencerDashboardUrl() {
        return env.influencerDashboardUrl;
    }

    appendParametersForInfluencerReferral(countryCode: String, encodedHashedPublisherId: string) {
        return "country=" + countryCode.toLowerCase() + "&" + "referral_id=" + encodedHashedPublisherId;
    }

    generateInfluencerInvitationLinkUrl(countryCode: String, encodedHashedPublisherId: string) {
        return this.getInfluencerDashboardUrl() + "/#/sign-in?" + this.appendParametersForInfluencerReferral(countryCode, encodedHashedPublisherId);
    }
}
