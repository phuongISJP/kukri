import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { QuickLink, PopupConfiguration, CreativeLinks } from '../../../../../shared/models';
import { CreativeService, SiteService, LocalStorageService, PublisherAccountService } from '../../../../../shared/services';
import { TutorialContainingPageBaseComponent } from "../../../../tutorial-containing-page-base/tutorial-containing-page-base.component";
import { defaultPopupOptions, defaultPopupActionsButtonName, onboardingStatus } from "../../../../../shared/constants/";
import { TranslateService } from '@ngx-translate/core';

@Component( {
    templateUrl: 'show-quick-link.component.html'
})

export class ShowQuickLinkComponent extends TutorialContainingPageBaseComponent {
    isLoading: boolean = false;
    alertFailSwitch: boolean;
    campaignId: number;
    quickLinkUrl: string;
    isGetAnAffiliateLinkPopupAllowed: boolean = false;
    firstAffiliateLinkPopupConfiguration: PopupConfiguration;
    onboardingStatus: string = '';
    creativeLinks: CreativeLinks;
    isCreativeLinksDisplay: boolean;
    quickLink: QuickLink;

    constructor( private creativeService: CreativeService, private siteService: SiteService,
                 protected localStorageService: LocalStorageService,
                 private publisherAccountService: PublisherAccountService, private router: Router, private translate: TranslateService) {
        super(localStorageService);
    }

    ngOnInit() {
        this.isLoading = true;
        this.isGetAnAffiliateLinkPopupAllowed = false;
        this.firstAffiliateLinkPopupConfiguration = new PopupConfiguration();
        this.isCreativeLinksDisplay = false;
        this.creativeLinks = new CreativeLinks();
        this.creativeService.getQuickLink(this.siteService.getCurrentSiteId(), Number( this.campaignId ))
            .subscribe(( quickLink: QuickLink ) => {
                this.quickLink = quickLink;
                this.quickLinkUrl = quickLink.affiliateLink;
                this.isLoading = false;
            }, error => {
                this.showFailedAlert();
                this.isLoading = false;
            });
    }
    
    showCreativeLinks( isSelected: boolean ) {
        if ( isSelected ) {
            this.showCreativeLinksModal();
            if ( this.isTutorialActivated() ) {
                this.publisherAccountService.getOnboardingStatus().subscribe(
                    ( currentOnboardingStatus ) => {
                        if ( currentOnboardingStatus == onboardingStatus.affiliateLinkRetrieved ) {
                            this.endApplyCampaignTutorial();
                        } else {
                            this.updateOnboardingStatus( onboardingStatus.affiliateLinkRetrieved );
                        }
                    }, error => {
                        this.showFailedAlert();
                    }
                );
            } else {
                this.showFirstAffiliateLinkMessage();
            }
        } else {
            this.showFailedAlert();
        }
    }

    private showFailedAlert(){
        this.alertFailSwitch = !this.alertFailSwitch;
    }

    showFirstAffiliateLinkMessage(): void {
        if (this.isTutorialActivated()) {
            this.firstAffiliateLinkPopupConfiguration = new PopupConfiguration();
            this.firstAffiliateLinkPopupConfiguration.title = "Congratulations!";
            this.firstAffiliateLinkPopupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
            const messages = ['You got the affiliate link to promote the campaign on your website.', 'Please add it to your site and lead site visitors to click and purchase on merchant site.']
            this.firstAffiliateLinkPopupConfiguration.messgaes = messages;
            this.firstAffiliateLinkPopupConfiguration.actionConfirmationButtonClass = '';
            this.isGetAnAffiliateLinkPopupAllowed = true;
        }
    }
    
    handleGetAnAffiliateLinkPopupResult( isConfirmed: boolean ): void {
        this.isGetAnAffiliateLinkPopupAllowed = false;
        this.endApplyCampaignTutorial();
        this.router.navigate( ['/dashboard'] );
    }
    
    updateOnboardingStatus( status: string ) {
        this.isLoading = true;
        this.publisherAccountService.updateOnboardingStatus( status ).subscribe(
            () => {
                this.isLoading = false;
                this.showFirstAffiliateLinkMessage();
            },
            error => {
                this.showFailedAlert();
                this.isLoading = false;
            }
        );
    }

    private closeCreativeLinks() {
        this.isCreativeLinksDisplay = false;
    }

    private showCreativeLinksModal() {
        this.creativeLinks = new CreativeLinks();
        this.translate.get( 'Affiliate Link' ).subscribe(( translatedTitle: string ) => {
            this.creativeLinks.title = translatedTitle;
            this.creativeLinks.affiliateLink = this.quickLink.affiliateLink;
            this.creativeLinks.trackingTemplate = this.quickLink.trackingTemplate;
            this.creativeLinks.finalUrl = this.quickLink.finalUrl;
            this.isCreativeLinksDisplay = true;
        });
    }
}