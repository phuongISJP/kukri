import { Component } from '@angular/core';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { env } from '../../environments/environment';
import { localStorageName, siteStatus, onboardingStatus, campaignStatus } from "../shared/constants";
import { Site } from "../shared/models";
import { AuthService, ErrorLogService, SiteService, PublisherAccountService, LocalStorageService, ReferralService, CampaignService, CountryService } from '../shared/services';
import { CustomNavigationExpansion } from '../shared/assets/scripts/customized/custom-navigation-expansion';
import { Router } from '@angular/router';
import { TutorialContainingPageBaseComponent } from "./tutorial-containing-page-base/tutorial-containing-page-base.component";

@Component( {
    selector: 'body',
    templateUrl: 'dashboard.component.html'
})

export class DashboardComponent extends TutorialContainingPageBaseComponent {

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
    constructor(
        private siteService: SiteService,
        private authService: AuthService,
        private errorLogService: ErrorLogService,
        private publisherAccountService: PublisherAccountService,
        private router: Router,
        protected localStorageService: LocalStorageService,
        private referralService: ReferralService,
        private campaignService: CampaignService,
        private countryService: CountryService) {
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
        if ( this.getCurrentStep() == this.tutorialStep[this.tutorialStep.tapMenuIcon]
            || this.getCurrentStep() == this.tutorialStep[this.tutorialStep.tapLogo]
            || this.getCurrentStep() == this.tutorialStep[this.tutorialStep.tapAffiliatedCampaignLogo] ) {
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
            const publisherCountryCode = data[1].toLowerCase();
            this.coursesLink = `https://academy.accesstrade.global/autologin.php?secret=${aes256Secret}&redirect=courses`;
            this.inpageLink = `https://inpage.es/autologin.php?secret=${aes256Secret}`;
            this.superPointPageLink = this.getSuperPointPageLink() + `${aes256Secret}&country=${publisherCountryCode}`;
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
}
