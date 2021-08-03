import {Component, Input, EventEmitter, Output} from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { TutorialContainingPageBaseComponent } from "../../../dashboard/tutorial-containing-page-base/tutorial-containing-page-base.component";
import {
    CreativeService,
    LocalStorageService,
    PublisherAccountService
} from "../../services/";
import { onboardingStatus, defaultPopupActionsButtonName, defaultPopupOptions } from "../../constants";
import { PopupConfiguration, CreativeLinks } from '../../models';
import { Router } from '@angular/router';
import { env } from "../../../../environments/environment";
@Component( {
    selector: 'creative-links',
    templateUrl: './creative-links.component.html'
} )

export class CreativeLinksComponent extends TutorialContainingPageBaseComponent {
    isVisible: boolean = false;
    copiedLink: string;
    alertAffiliateCopiedSuccessSwitch: boolean;
    alertTextLinkCopiedSuccessSwitch: boolean;
    alertBannerCopiedSuccessSwitch: boolean;
    alertCopiedFailedSwitch: boolean;
    alertTrackingTemplateCopiedSuccessSwitch: boolean;
    alertFinalUrlCopiedSuccessSwitch: boolean;
    isAlertWarningSwitch: boolean;
    isLoading: boolean = false;
    firstAffiliateLinkPopupConfiguration: PopupConfiguration;
    isGetAnAffiliateLinkPopupAllowed: boolean = false
    isShownGoogleAdsUrls: boolean = false;

    @Input() creativeLink: CreativeLinks;

    @Input( 'isVisible' )
    set setVisible( isVisible: boolean ) {
        this.isVisible = isVisible;
    };

    @Input( 'isAlertWarningSwitch' )
    set setAlertWarningSwitch( isAlertWarningSwitch: boolean ) {
        this.isAlertWarningSwitch = isAlertWarningSwitch;
    };

    @Output() closeCreativeLinks = new EventEmitter<boolean>();

    constructor( private translate: TranslateService,
        protected localStorageService: LocalStorageService,
        private publisherAccountService: PublisherAccountService,
        private creativeService: CreativeService,
        private router: Router ) {
        super( localStorageService );
    }

    ngOnInit() {
        this.isGetAnAffiliateLinkPopupAllowed = false;
        this.firstAffiliateLinkPopupConfiguration = new PopupConfiguration();
        this.checkGoogleAdsUrlsViewPermission();
    }       

    onCopy( isCopied: boolean, copiedLink: string ) {
        if ( isCopied ) {
            this.copiedLink = copiedLink;
            this.showCopiedSuccessAlert();
        } else {
            this.showCopiedFailedAlert();
        }
    }
    
    showCopiedSuccessAlert() {
        switch ( this.copiedLink ) {
            case this.creativeLink.affiliateLink:
                this.isLoading = true;
                if ( this.isTutorialActivated() ) {
                    this.executeTutorialSteps();
                }
                else {
                    this.isLoading = false;
                    this.alertAffiliateCopiedSuccessSwitch = !this.alertAffiliateCopiedSuccessSwitch;
                }
                break;
            case this.creativeLink.textLink:
                this.alertTextLinkCopiedSuccessSwitch = !this.alertTextLinkCopiedSuccessSwitch;
                break;
            case this.creativeLink.imageLink:
                this.alertBannerCopiedSuccessSwitch = !this.alertBannerCopiedSuccessSwitch;
                break;
            case this.creativeLink.trackingTemplate:
                this.alertTrackingTemplateCopiedSuccessSwitch = !this.alertTrackingTemplateCopiedSuccessSwitch;
                break;
            case this.creativeLink.finalUrl:
                this.alertFinalUrlCopiedSuccessSwitch = !this.alertFinalUrlCopiedSuccessSwitch;
                break;
            default:
                break;
        }
    }
    
    showCopiedFailedAlert() {
        this.alertCopiedFailedSwitch = !this.alertCopiedFailedSwitch;
    }

    closeModal() {
        this.closeCreativeLinks.emit( true );
    }

    executeTutorialSteps() {
        this.publisherAccountService.getOnboardingStatus().subscribe(
            ( currentOnboardingStatus ) => {
                if ( currentOnboardingStatus == onboardingStatus.affiliateLinkRetrieved ) {
                    this.endApplyCampaignTutorial();
                    this.isLoading = false;
                    this.alertAffiliateCopiedSuccessSwitch = !this.alertAffiliateCopiedSuccessSwitch;
                } else {
                    this.updateOnboardingStatus( onboardingStatus.affiliateLinkRetrieved );
                }
            }, error => {
                this.isLoading = false;
                this.showCopiedFailedAlert();
            }
        );
    }

    updateOnboardingStatus( status: string ) {
        this.publisherAccountService.updateOnboardingStatus( status ).subscribe(
            () => {
                this.isLoading = false;
                this.showFirstAffiliateLinkMessage();
                this.alertAffiliateCopiedSuccessSwitch = !this.alertAffiliateCopiedSuccessSwitch;
            },
            error => {
                this.isLoading = false;
                this.showCopiedFailedAlert();
            }
        );
    }

    showFirstAffiliateLinkMessage(): void {
        this.firstAffiliateLinkPopupConfiguration = new PopupConfiguration();
        this.firstAffiliateLinkPopupConfiguration.title = "Congratulations!";
        this.firstAffiliateLinkPopupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
        const messages = ['You got the affiliate link to promote the campaign on your website.', 'Please add it to your site and lead site visitors to click and purchase on merchant site.']
        this.firstAffiliateLinkPopupConfiguration.messgaes = messages;
        this.firstAffiliateLinkPopupConfiguration.actionConfirmationButtonClass = '';
        this.isGetAnAffiliateLinkPopupAllowed = true;
    }

    handleGetAnAffiliateLinkPopupResult( isConfirmed: boolean ): void {
        this.isGetAnAffiliateLinkPopupAllowed = false;
        this.endApplyCampaignTutorial();
        this.router.navigate( ['/dashboard'] );
    }

    checkGoogleAdsUrlsViewPermission(): void {
        this.creativeService.isShownGoogleAdsUrls().subscribe(
            ( isShownGoogleAdsUrls: boolean ) => {
                this.isShownGoogleAdsUrls = isShownGoogleAdsUrls;
             }
        );
    }
}