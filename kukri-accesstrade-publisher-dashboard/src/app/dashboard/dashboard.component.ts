import {
    AfterViewChecked, ChangeDetectorRef,
    Component,
    DoCheck,
    HostListener,
    OnInit
} from '@angular/core';
import { forkJoin } from 'rxjs';
import { env } from '../../environments/environment';
import {
    accountTypes,
    BankAccount,
    CampaignService,
    campaignStatus, countryCodes,
    CountryService,
    CryptoService,
    ErrorLogService,
    localStorageName,
    LocalStorageService,
    menuItemIds,
    menuItemPath,
    onboardingStatus,
    PagesService,
    PublisherAccountService,
    ReferralService,
    Site,
    SiteService,
    siteStatus,
    tutorialStep
} from '../shared';
import {
    CustomNavigationExpansion
} from '../shared/assets/scripts/customized/custom-navigation-expansion';
import { NavigationEnd, Router } from '@angular/router';
import { TutorialContainingPageBaseComponent } from './tutorial-containing-page-base';
import { selectAccountDetails } from '../store/selectors/account.selectors';
import { AppState } from '../store/app.state';
import { Store } from '@ngrx/store';
import { loadPublisherCurrency } from '../store/actions/account.actions';

@Component( {
    selector: 'app-dashboard',
    templateUrl: 'dashboard.component.html',
    styleUrls: ['dashboard.component.scss'],
} )

export class DashboardComponent extends TutorialContainingPageBaseComponent implements OnInit, DoCheck, AfterViewChecked {
    private aes256SingleSignOnKey: string = 'UryQp3bSYwEmK2XeB4Nw8BdUaGq56Ref';
    private aes256SingleSignOnIV: string = 'iv29V5ziYK3FlV1b';

    isLoading: boolean;
    isFailed: boolean;
    isReferralMenuEnabled: boolean = false;
    isReferralUrlEnabled: boolean = false;
    hasApprovedSite: boolean = false;
    isNavigationExpanded: boolean = false;
    isShowAcademyMenu: boolean = env.isShowAcademyMenu;
    isToolsMenuEnabled: boolean = env.isToolsMenuEnabled;
    isSmartLinkTagMenuEnabled: boolean = false;
    coursesLink: string = '';
    inpageLink: string = '';
    superPointPageLink: string = '';
    isSuperPointEnabled: boolean = false;
    isInfluencerPublisher: boolean = false;
    influencerDashboardUrl: string = '';
    publisherCountryCode: string = '';
    bankAccount: BankAccount;
    sites: Site[];
    sitesIsEmpty: boolean;
    isSingleSignOn: boolean = false;
    shopBonusPageLink: string = '';
    tiktokShopBonusPageLink: string = '';
    isShopBonusEnabled: boolean = false;
    isTikTokShopEnabled: boolean = false;
    currentPath: string;
    menuItemIds = menuItemIds;
    pageTitle: string = 'Dashboard';
    isMobile: boolean = false;
    pathToClassMap = {
        [menuItemPath.CAMPAIGN_LIST_PATH]: menuItemIds.CAMPAIGNS,
        [menuItemPath.VOUCHERS_PATH]: menuItemIds.VOUCHERS,
        [menuItemPath.CUSTOM_CREATIVE_PATH]: menuItemIds.CUSTOM_CREATIVE,
        [menuItemPath.ACCOUNT_SETTING_PATH]: menuItemIds.ACCOUNT_SETTINGS,
        [menuItemPath.REPORT_CONVERSION_PATH]: menuItemIds.REPORT_CONVERSION,
        [menuItemPath.REPORT_DAILY_PATH]: menuItemIds.REPORT_DAILY,
        [menuItemPath.REPORT_MONTHLY_PATH]: menuItemIds.REPORT_MONTHLY,
        [menuItemPath.REPORT_MONTHLY_DEVICE_PATH]: menuItemIds.REPORT_MONTHLY_DEVICE,
        [menuItemPath.REPORT_DAILY_DEVICE_PATH]: menuItemIds.REPORT_DAILY_DEVICE,
        [menuItemPath.REPORT_CAMPAIGN_PATH]: menuItemIds.REPORT_CAMPAIGN,
        [menuItemPath.REPORT_CREATIVE_PATH]: menuItemIds.REPORT_CREATIVE,
        [menuItemPath.REPORT_SUB_ID_PATH]: menuItemIds.REPORT_SUB_ID,
        [menuItemPath.REPORT_CUSTOM_PATH]: menuItemIds.REPORT_CUSTOM,
        [menuItemPath.PAYMENT_PATH]: menuItemIds.PAYMENTS,
        [menuItemPath.INVITATION_URL_PATH]: menuItemIds.INVITATION_URL,
        [menuItemPath.REFEREE_REPORT_PATH]: menuItemIds.REFEREE_REPORT,
        [menuItemPath.REFERRER_CONVERSION_REPORT_PATH]: menuItemIds.REFERRER_CONVERSION_REPORT,
        [menuItemPath.SUPPORT_PATH]: menuItemIds.SUPPORT,
        [menuItemPath.FAQ_PATH]: menuItemIds.FAQ,
        [menuItemPath.ABOUT_US_PATH]: menuItemIds.ABOUT_US,
    };
    mobileBreakpoint = 768;
    isAccountMenuExpanded: boolean;
    isLanguageMenuExpanded: boolean;

    constructor(
        private siteService: SiteService,
        private errorLogService: ErrorLogService,
        private publisherAccountService: PublisherAccountService,
        private router: Router,
        protected localStorageService: LocalStorageService,
        private referralService: ReferralService,
        private campaignService: CampaignService,
        private countryService: CountryService,
        private cryptoService: CryptoService,
        protected pagesService: PagesService,
        private store: Store<AppState>,
        private cdr: ChangeDetectorRef
    ) {
        super( localStorageService );
    }

    ngOnInit() {
        this.isMobile = window.innerWidth <= this.mobileBreakpoint;
        this.checkOnboardingStatus();
        this.initiateCustomNavigationExpansion();
        localStorage[localStorageName.canShowNoActiveSitePopup] = Number( true );
        this.dispatchCurrency();
        this.errorLogService.commitAvailableErrorLog();
        this.getListSite();
        this.getLatestCampaign();
        this.endApplyCampaignTutorial();
        this.generateSuperLoginLinks();
        this.setReferralMenu();
        this.setSuperPointEnabled();
        this.setSmartLinkTagEnabled();
        this.isSingleSignOn = this.localStorageService.getBooleanItem( localStorageName.isSingleSignOn );
        this.setInfluencePublisher();
        this.currentPath = this.router.url;
        this.router.events.subscribe( ( event ) => {
            if ( event instanceof NavigationEnd ) {
                this.removeActiveClass();
                this.currentPath = event.url;
                this.detectCurrentPath();
            }
        } );
        this.loadPublisherCurrency();
    }

    ngAfterViewChecked() {
        this.detectCurrentPath();
    }

    loadPublisherCurrency() {
        this.store.dispatch( loadPublisherCurrency() );
    }

    detectCurrentPath() {
        this.removeActiveClass();
        
        if ( this.currentPath === menuItemPath.DASHBOARD_PATH ) {
            const menuItem = document.getElementById( menuItemIds.DASHBOARD );
            if ( menuItem ) {
                menuItem.classList.add( 'active' );
            }
            this.pageTitle = 'Dashboard'
            this.pagesService.pageTitle.next( this.pageTitle );
        }
        
        const isReportPath = this.currentPath.includes( '/sites/reports/' );
        if ( isReportPath ) {
            const reportsMenuItem = document.getElementById( menuItemIds.REPORTS );
            if ( reportsMenuItem ) {
                reportsMenuItem.classList.add( 'active' );
            }
        }
        
        for ( const [itemPath, elementId] of Object.entries( this.pathToClassMap ) ) {
            if ( this.currentPath.includes( itemPath ) ) {
                const menuItem = document.getElementById( elementId );
                if ( menuItem ) {
                    menuItem.classList.add( 'active' );
                }
            }
        }
        this.cdr.detectChanges();
    }

    removeActiveClass() {
        const menuItems = document.querySelectorAll( '.parent-link' );
        const subMenuItems = document.querySelectorAll( '.sub-link' );
        menuItems.forEach( ( item ) => {
            item.classList.remove( 'active' );
        } );
        subMenuItems.forEach( ( item ) => {
            item.classList.remove( 'active' );
        } );
    }

    addActiveClass( id: string ) {
        this.removeActiveClass();
        const menuItem = document.getElementById( id );
        if ( menuItem ) {
            menuItem.classList.add( 'active' );
        }
    }

    getListSite() {
        this.siteService.listSites().subscribe( {
            next : ( sites: Site[] ) => {
                this.siteService.setSites( sites );
                this.siteService.sitesIsEmpty$.subscribe( isEmpty => this.sitesIsEmpty = isEmpty );
                this.siteService.currentSites.subscribe( sites => this.sites = sites );
                this.detectCurrentSite();
                this.isLoading = false;
            },
            error: () => {
                this.isFailed = true;
                this.isLoading = false;
            } }
        );
    }

    setCurrentSite() {
        if ( this.sites != null ) {
            this.sites.forEach( site => {
                if ( site.status === siteStatus.approved ) {
                    this.siteService.setCurrentSiteId( site.id );
                    this.hasApprovedSite = true;
                    this.isLoading = false;
                }
            } );
        }
    }

    dispatchCurrency() {
        this.store.dispatch( loadPublisherCurrency() )
    };

    toggle( event: any ) {
        if ( !event.target.hasAttribute( 'data-toggle' ) &&
            !event.target.parentNode.hasAttribute( 'data-toggle' ) ) {
            this.isNavigationExpanded = !this.isNavigationExpanded;
        }
        this.scrollDisable();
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
        if ( this.isTutorialActivated() ) {
            this.doSwitchTutorial();
            document.body.style.overflow = 'hidden';
        }
    }

    nextStepTutorial( event: {} = {} ) {
        let step: string;
        if ( this.localStorageService.getBooleanItem( 'isGetAffiliateLinkTutorial' ) ) {
            step = this.tutorialStep[this.tutorialStep.tapAffiliated];
        } else {
            step = this.tutorialStep[this.tutorialStep.tapRecommended];
        }
        this.goToStep( step, event );
        if ( this.isTutorialAvailable( step ) ) {
            this.localStorageService.removeItem( 'isGetAffiliateLinkTutorial' );
        }
    }

    generateSuperLoginLinks() {
        forkJoin( [this.publisherAccountService.generateSingleSignOnKey(),
            this.countryService.getPublisherCountryCode()] ).subscribe( data => {
            const aes256Secret = data[0];
            const countryCode = data[1].toLowerCase();
            this.publisherCountryCode = countryCode;
            this.countryService.publisherCountryCode.next( countryCode );
            this.coursesLink = `https://academy.accesstrade.global/autologin.php?secret=${aes256Secret}&redirect=courses`;
            this.inpageLink = `https://inpage.es/autologin.php?secret=${aes256Secret}`;
            this.superPointPageLink = this.getSuperPointPageLink() + `${aes256Secret}&country=${this.publisherCountryCode}`;
            this.shopBonusPageLink = this.getShopBonusPageLink() + `${aes256Secret}`;
            this.tiktokShopBonusPageLink = this.getTiktokShopBonusPageLink() + `${aes256Secret}`;
            this.setShopBonusEnabled( this.publisherCountryCode );
            this.setTikTokShopEnabled( this.publisherCountryCode );
        } );
    }

    getSuperPointPageLink() {
        return env.superPointPageLink;
    }

    setShopBonusEnabled( countryCode: string ) {
        this.isShopBonusEnabled = env.isShopBonusEnabled[countryCode.toLowerCase()];
    }

    getShopBonusPageLink() {
        return env.shopBonusPageLink;
    }

    getTiktokShopBonusPageLink() {
        return env.tiktokShopBonusPageLink;
    }

    setTikTokShopEnabled( countryCode: string ) {
        this.isTikTokShopEnabled = env.isTikTokShopEnabled[countryCode.toLowerCase()];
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

    setReferralMenuAndInvitationUrlStatus( campaignId: number ) {
        this.campaignService.findCampaignStatus( campaignId ).subscribe(
            ( currentCampaignStatus ) => {
                if ( currentCampaignStatus == campaignStatus.terminated ) {
                    this.isReferralMenuEnabled = false;
                    this.isReferralUrlEnabled = false;
                } else if ( currentCampaignStatus == campaignStatus.running ) {
                    this.isReferralMenuEnabled = true;
                    this.isReferralUrlEnabled = true;
                } else {
                    this.isReferralMenuEnabled = true;
                    this.isReferralUrlEnabled = false;
                }
            }
        );
    }

    getLatestCampaign() {
        this.campaignService.getLatestCampaigns().subscribe( {
            next: ( campaigns ) => {
                this.campaignService.latestCampaigns.next( campaigns );
            },
            error: ( error ) => {
                this.isFailed = true;
            }
        } );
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
        );
    }

    setInfluencePublisher() {
        this.isLoading = true;
        this.store.select( selectAccountDetails ).subscribe( ( publisherAccount: any ) => {
                this.isLoading = false;
                const accountType: string = publisherAccount.accountType;
                this.publisherAccountService.setPublisherAccount( publisherAccount );
                this.isInfluencerPublisher = (accountTypes.INFLUENCER == accountTypes[accountType]);
                if ( this.isInfluencerPublisher ) {
                    this.influencerDashboardUrl = this.generateInfluencerLinkUrl();
                }
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    generateInfluencerLinkUrl(): string {
        return this.getInfluencerDashboardUrl() + `/#/sign-in/single-sign-on?token=${this.generateToken()}`;
    }

    getInfluencerDashboardUrl(): string {
        return env.influencerDashboardUrl;
    }

    generateToken(): string {
        const userUid = this.localStorageService.getStringItem( localStorageName.userUid ) || '';
        const secretKey = this.localStorageService.getStringItem( localStorageName.secretKey ) || '';
        const isUserSingleSignIn = true;
        return encodeURIComponent( this.cryptoService.encryptAES256(
            `${userUid}:${secretKey}:${this.publisherCountryCode.toUpperCase()}:${isUserSingleSignIn}`,
            this.aes256SingleSignOnKey,
            this.aes256SingleSignOnIV ) );
    }

    @HostListener( 'document:click', ['$event'] )
    onClick( event: PointerEvent ) {
        if ( this.isNavigationExpanded && event.target['classList'].contains( 'show' ) ) {
            this.isNavigationExpanded = false;
        }
        if ( this.isNavigationExpanded && window.innerWidth <= this.mobileBreakpoint ) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    @HostListener( 'window:resize', ['$event'] )
    onResize( ) {
        if ( window.innerWidth > this.mobileBreakpoint ) {
            this.isNavigationExpanded = false;
            document.body.style.overflow = '';
        }
    }


    private detectCurrentSite() {
        if ( this.siteService.getCurrentSiteId() ) {
            this.hasApprovedSite = true;
        } else {
            this.setCurrentSite();
        }
    }

    handleToggleNavigation() {
        if ( this.isNavigationExpanded && this.isTutorialActivated() ) {
            this.isNavigationExpanded = true;
        } else {
            this.isNavigationExpanded = !this.isNavigationExpanded;
        }
        const asideElement = document.querySelector( '.navigation-menu' );
        if ( asideElement ) {
            if ( this.isTutorialActivated() ) {
                asideElement.classList.remove( 'scrollable' );
            } else {
                asideElement.classList.add( 'scrollable' );
            }
        }
        this.goToStep( tutorialStep[tutorialStep.tapCampaigns] );
    }

    private scrollDisable() {
        if ( this.isNavigationExpanded && window.innerWidth <= this.mobileBreakpoint ) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    closeMenu() {
        this.isNavigationExpanded = false;
    }

    accountMenuOpen(event: boolean) {
        this.isAccountMenuExpanded = event;
        document.body.classList.toggle('overflow-hidden', this.isAccountMenuExpanded);
    }

    languageMenuOpen(event: boolean) {
        this.isLanguageMenuExpanded = event;
        document.body.classList.toggle('overflow-hidden', this.isLanguageMenuExpanded);
    }
}
