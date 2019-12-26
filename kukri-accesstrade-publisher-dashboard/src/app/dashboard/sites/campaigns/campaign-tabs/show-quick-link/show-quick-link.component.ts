import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { QuickLink, PopupConfiguration } from '../../../../../shared/models';
import { CreativeService, SiteService, LocalStorageService } from '../../../../../shared/services';
import { TutorialContainingPageBaseComponent } from "../../../../tutorial-containing-page-base/tutorial-containing-page-base.component";
import { defaultPopupOptions, defaultPopupActionsButtonName } from "../../../../../shared/constants/";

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
                 protected localStorageService: LocalStorageService, private router: Router) {
        super(localStorageService);
    }

    ngOnInit() {
        this.isLoading = true;
        this.isGetAnAffiliateLinkPopupAllowed = false;
        this.firstAffiliateLinkPopupConfiguration = new PopupConfiguration();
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
            this.showFirstAffiliateLinkMessage();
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
            let messages: Array<string> = [];
            messages.push( "You got the affiliate link to promote the campaign on your website." );
            messages.push( "Please add it to your site and lead site visitors to click and purchase on merchant site." );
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
}