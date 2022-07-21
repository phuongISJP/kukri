import { Component } from '@angular/core';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { env } from '../../environments/environment';
import {
    accountTypes,
    campaignStatus,
    localStorageName,
    onboardingStatus,
    siteStatus
} from "../shared/constants";
import { Site } from "../shared/models";
import {
    AuthService,
    CampaignService,
    CountryService,
    CryptoService,
    ErrorLogService,
    LocalStorageService,
    PublisherAccountService,
    ReferralService,
    SiteService
} from '../shared/services';
import { CustomNavigationExpansion } from '../shared/assets/scripts/customized/custom-navigation-expansion';
import { Router } from '@angular/router';
import { TutorialContainingPageBaseComponent } from "./tutorial-containing-page-base/tutorial-containing-page-base.component";

@Component( {
    selector: 'body',
    templateUrl: 'dashboard.component.html'
})

export class DashboardComponent extends TutorialContainingPageBaseComponent {

    private aes256SingleSignOnKey: string = 'UryQp3bSYwEmK2XeB4Nw8BdUaGq56Ref';
    private aes256SingleSignOnIV: string = 'iv29V5ziYK3FlV1b';

    isLoading: boolean;
    isFailed: boolean;
    isReferralMenuEnabled: boolean = false;
    isReferralUrlEnabled: boolean = false;
    hasApprovedSite: boolean = false;
    isNavigationExpanded: boolean = false;
    isShowAcademyMenu : boolean = env.isShowAcademyMenu;
    isToolsMenuEnabled : boolean = env.isToolsMenuEnabled;
    isSmartLinkTagMenuEnabled : boolean = false;
    coursesLink: string = '';
    inpageLink: string = '';
    superPointPageLink: string = '';
    isSuperPointEnabled: boolean = false;
    isInfluencerPublisher: boolean = false;
    influencerDashboardUrl: string = '';
    publisherCountryCode: string = '';

    constructor(
        private siteService: SiteService,
        private authService: AuthService,
        private errorLogService: ErrorLogService,
        private publisherAccountService: PublisherAccountService,
        private router: Router,
        protected localStorageService: LocalStorageService,
        private referralService: ReferralService,
        private campaignService: CampaignService,
        private countryService: CountryService,
        private cryptoService: CryptoService) {
        super(localStorageService);
    }

    ngOnInit() {
        this.checkOnboardingStatus();
        this.initiateCustomNavigationExpansion();
        localStorage[localStorageName.canShowNoActiveSitePopup] = Number( true );
        this.errorLogService.commitAvailableErrorLog();
        if ( this.siteService.getCurrentSiteId() ) {
            this.hasApprovedSite = true;
            this.isLoading = false;
        } else {
            this.setCurrentSite();
        }
        this.endApplyCampaignTutorial();
        this.generateSuperLoginLinks();
        this.setReferralMenu();
        this.setSuperPointEnabled();
        this.setSmartLinkTagEnabled();
        this.setInfluencerPublisher();
    }

    setCurrentSite() {
        this.siteService.listSites().subscribe(
            ( sites: Site[] ) => {
                if ( sites != null ) {
                    for ( let i: number = 0; i < sites.length; i++ ) {
                        if ( sites[i].status == siteStatus.approved ) {
                            this.siteService.setCurrentSiteId( sites[i].id );
                            this.hasApprovedSite = true;
                            this.isLoading = false;
                            return;
                        }
                    }
                }
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    signOut() {
        this.router.navigate( ['/sign-in'] );
    }

    toggle( event ) {
        if ( !event.target.hasAttribute( 'data-toggle' ) &&
            !event.target.parentNode.hasAttribute( 'data-toggle' ) ) {
            this.isNavigationExpanded = !this.isNavigationExpanded;
        }
    }

    initiateCustomNavigationExpansion() {
        new CustomNavigationExpansion();
    }

    checkOnboardingStatus() {
        this.publisherAccountService.getOnboardingStatus().subscribe(
            ( currentOnboardingStatus ) => {
                if ( currentOnboardingStatus == onboardingStatus.joinUs ) {
                    this.router.navigate( ['/dashboard/welcome-messages/join-us'] );
                } else if ( currentOnboardingStatus == onboardingStatus.exploreWithUs ) {
                    this.router.navigate( ['/dashboard/welcome-messages/explore-with-us'] );
                }
            }
        );
    }

    ngDoCheck() {
        if ( this.getCurrentStep() == this.tutorialStep[this.tutorialStep.tapMenuIcon] ) {
            this.doSwitchTutorial();
        }
        else if ( !this.isSmartPhone() &&
            this.getCurrentStep() == this.tutorialStep[this.tutorialStep.tapCampaigns] ) {
            this.doSwitchTutorial();
       }
    }

    nextStepTutorial(event: {} = {}) {
        let step: string;
        if (this.localStorageService.getBooleanItem('isGetAffiliateLinkTutorial')) {
            step = this.tutorialStep[this.tutorialStep.tapAffiliated];
        } else {
            step = this.tutorialStep[this.tutorialStep.tapRecommended];
        }
        this.goToStep(step, event);
        if (this.isTutorialAvailable(step)) {
            this.localStorageService.removeItem('isGetAffiliateLinkTutorial');
        }
    }

    generateSuperLoginLinks() {
        forkJoin( [ this.publisherAccountService.generateSingleSignOnKey(),
                    this.countryService.getPublisherCountryCode() ] ).subscribe( data => {
            const aes256Secret = data[0];
            this.publisherCountryCode = data[1].toLowerCase();
            this.coursesLink = `https://academy.accesstrade.global/autologin.php?secret=${aes256Secret}&redirect=courses`;
            this.inpageLink = `https://inpage.es/autologin.php?secret=${aes256Secret}`;
            this.superPointPageLink = this.getSuperPointPageLink() + `${aes256Secret}&country=${this.publisherCountryCode}`;
        } );
    }

    getSuperPointPageLink() {
        return env.superPointPageLink;
    }

    setReferralMenu() {
        const defaultReferralCampaignId = 0;
        this.referralService.findReferralCampaignId().subscribe(
            ( referralCampaignId ) => {
                if ( referralCampaignId != defaultReferralCampaignId ) {
                    this.setReferralMenuAndInvitationUrlStatus( referralCampaignId );
                }
            }
        );
    }

    setReferralMenuAndInvitationUrlStatus( campaignId ) {
        this.campaignService.findCampaignStatus( campaignId ).subscribe(
            ( currentCampaignStatus ) => {
                if ( currentCampaignStatus == campaignStatus.terminated ) {
                    this.isReferralMenuEnabled = false;
                    this.isReferralUrlEnabled = false
                } else if ( currentCampaignStatus == campaignStatus.running ) {
                    this.isReferralMenuEnabled = true;
                    this.isReferralUrlEnabled = true
                } else {
                    this.isReferralMenuEnabled = true;
                    this.isReferralUrlEnabled = false
                }
            }
        );
    }

    setSuperPointEnabled() {
        this.countryService.isSuperPointEnabled().subscribe(
            ( isSuperPointEnabled: boolean ) => {
                this.isSuperPointEnabled = isSuperPointEnabled;
            }
        );
    }

    setSmartLinkTagEnabled() {
        this.publisherAccountService.getIsSmartLinkTagIsEnabled().subscribe(
            ( isSmartLinkTagEnabled: boolean ) => {
                this.isSmartLinkTagMenuEnabled = isSmartLinkTagEnabled;
            }
        )
    }

    setInfluencerPublisher() {
        this.isLoading = true;
        this.publisherAccountService.getAccount().subscribe(
            publisherAccount => {
                this.isLoading = false;
                const accountType: string = publisherAccount.accountType;
                this.isInfluencerPublisher = ( accountTypes.INFLUENCER == accountTypes[ accountType ] );
                if ( this.isInfluencerPublisher ) {
                    const encryptSocialNetworkAccountId = this.getEncryptSocialNetworkAccountId( publisherAccount.socialNetworkAccountId );
                    this.influencerDashboardUrl = this.generateInfluencerLinkUrl( encryptSocialNetworkAccountId );
                }
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    generateInfluencerLinkUrl( encryptSocialNetworkAccountId: string ): string {
        return this.getInfluencerDashboardUrl() + `/#/sign-in/single-sign-on?id=${encryptSocialNetworkAccountId}&country=${this.publisherCountryCode.toUpperCase()}`;
    }

    getInfluencerDashboardUrl(): string {
        return env.influencerDashboardUrl;
    }

    getEncryptSocialNetworkAccountId( socialNetworkAccountId: string ): string {
        return encodeURIComponent(this.cryptoService.encryptAES256(
                socialNetworkAccountId,
                this.aes256SingleSignOnKey,
                this.aes256SingleSignOnIV));
    }
}
