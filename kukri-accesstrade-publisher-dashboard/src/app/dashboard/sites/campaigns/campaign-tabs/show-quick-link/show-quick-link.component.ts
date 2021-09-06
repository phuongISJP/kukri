import { Component } from '@angular/core';
import { QuickLink, PopupConfiguration, CreativeLinks } from '../../../../../shared/models';
import { CreativeService, SiteService, LocalStorageService, CampaignTabService } from '../../../../../shared/services';
import { TutorialContainingPageBaseComponent } from "../../../../tutorial-containing-page-base/tutorial-containing-page-base.component";
import { TranslateService } from '@ngx-translate/core';
import { campaignTab } from 'src/app/shared/constants/campaigns';

@Component( {
    templateUrl: 'show-quick-link.component.html'
})

export class ShowQuickLinkComponent extends TutorialContainingPageBaseComponent {
    isLoading: boolean = false;
    alertFailSwitch: boolean;
    campaignId: number;
    quickLinkUrl: string;
    creativeLinks: CreativeLinks;
    isCreativeLinksDisplay: boolean;
    quickLink: QuickLink;
    isCjAffiliateCampaign: boolean;

    constructor( private creativeService: CreativeService, private siteService: SiteService,
                 protected localStorageService: LocalStorageService, private translate: TranslateService,
                 private campaignTabService: CampaignTabService) {
        super(localStorageService);
    }

    ngOnInit() {
        this.isLoading = true;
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
        } else {
            this.showFailedAlert();
        }
    }

    customize() {
        this.campaignTabService.closeTabs();
        this.campaignTabService.selectCampaign( this.campaignId, '', campaignTab.customCreatives, true, this.isCjAffiliateCampaign, this.quickLink.landingUrl, '', '' , null, true);
    }

    private showFailedAlert(){
        this.alertFailSwitch = !this.alertFailSwitch;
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
            this.creativeLinks.isGoogleAdsUrlsVisible = this.quickLink.isGoogleAdsUrlsVisible;
            this.isCreativeLinksDisplay = true;
            this.creativeLinks.isCjAffiliateCampaign = this.isCjAffiliateCampaign;
        });
    }
}