import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { QuickLink, PopupConfiguration } from '../../../../../shared/models';
import { CreativeService, SiteService, LocalStorageService, PublisherAccountService } from '../../../../../shared/services';
import { TutorialContainingPageBaseComponent } from "../../../../tutorial-containing-page-base/tutorial-containing-page-base.component";
import { defaultPopupOptions, defaultPopupActionsButtonName, onboardingStatus, currentOnboardingStatus } from "../../../../../shared/constants/";

@Component( {
    templateUrl: 'show-quick-link.component.html'
})

export class ShowQuickLinkComponent extends TutorialContainingPageBaseComponent {
    isLoading: boolean = false;
    alertFailSwitch: boolean;
    alertCopiedSwitch: boolean;
    campaignId: number;
    quickLinkUrl: string;
    isGetAnAffiliateLinkPopupAllowed: boolean = false;
    firstAffiliateLinkPopupConfiguration: PopupConfiguration;

    constructor( private creativeService: CreativeService, private siteService: SiteService,
                 protected localStorageService: LocalStorageService,
                 private publisherAccountService: PublisherAccountService, private router: Router) {
        super(localStorageService);
    }

    ngOnInit() {
        this.isLoading = true;
        this.isGetAnAffiliateLinkPopupAllowed = false;
        this.firstAffiliateLinkPopupConfiguration = new PopupConfiguration();
        if ( this.localStorageService.getStringItem( currentOnboardingStatus ) != onboardingStatus.affiliateLinkRetrieved ) {
            this.publisherAccountService.getOnboardingStatus().subscribe(
                ( onboardingStatus ) => {
                    this.localStorageService.setItem( currentOnboardingStatus, onboardingStatus );
                }, error => {
                    this.showFailedAlert();
                    this.isLoading = false;
                }
            );
        }
        this.creativeService.getQuickLink(this.siteService.getCurrentSiteId(), Number( this.campaignId ))
            .subscribe(( quickLink: QuickLink ) => {
                this.quickLinkUrl = quickLink.affiliateLink;
                this.isLoading = false;
            }, error => {
                this.showFailedAlert();
                this.isLoading = false;
            });
    }
    
    onCopy( isCopied: boolean ) {

        if ( isCopied ) {
            this.showCopiedAlert();
            if ( this.isTutorialActivated() && this.localStorageService.getStringItem(currentOnboardingStatus) != onboardingStatus.affiliateLinkRetrieved ) {
                this.updateOnboardingStatus( onboardingStatus.affiliateLinkRetrieved );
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

    private showCopiedAlert(){
        this.alertCopiedSwitch = !this.alertCopiedSwitch;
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
                this.localStorageService.setItem( currentOnboardingStatus, status );
                this.isLoading = false;
                this.showFirstAffiliateLinkMessage();
            },
            error => {
                this.showFailedAlert();
                this.isLoading = false;
            }
        );
    }
}