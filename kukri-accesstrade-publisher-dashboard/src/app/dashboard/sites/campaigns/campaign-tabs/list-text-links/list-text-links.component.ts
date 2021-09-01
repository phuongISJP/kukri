import { Component } from '@angular/core';
import {
    CampaignTabService,
    CreativeService,
    SiteService
} from '../../../../../shared/services';
import { TextLink, CreativeLinks, Item, ItemGroup } from '../../../../../shared/models';
import { campaignTab } from '../../../../../shared/constants';

@Component( {
    templateUrl: 'list-text-links.component.html'
})

export class ListTextLinksComponent {
    isLoading: boolean = false;
    alertFailSwitch: boolean;
    campaignId: number;
    campaignName: string;
    textLinks: TextLink[];
    isCustomCreativeAvailable: boolean = false;
    creativeLinks: CreativeLinks;
    isCreativeLinksDisplay: boolean;
    isCjAffiliateCampaign: boolean;

    constructor( private creativeService: CreativeService,
                 private siteService: SiteService,
                 private campaignTabService: CampaignTabService ) {
    }

    ngOnInit() {
        this.isLoading = true;
        this.isCreativeLinksDisplay = false;
        this.creativeLinks = new CreativeLinks();
        this.creativeService.listTextLinks( this.siteService.getCurrentSiteId(), this.campaignId )
            .subscribe(( textLinks: TextLink[] ) => {
                this.textLinks = textLinks;
                this.isLoading = false;
            }, error => {
                this.showFailedAlert();
                this.isLoading = false;
            });
    }

    showCreativeLinks( isSelected: boolean, selectedTextLink: TextLink ) {
        if ( isSelected ) {
            this.creativeLinks = new CreativeLinks();
            this.creativeLinks.title = selectedTextLink.text;
            this.creativeLinks.textLink = selectedTextLink.textLink;
            this.creativeLinks.trackingTemplate = selectedTextLink.trackingTemplate;
            this.creativeLinks.finalUrl = selectedTextLink.finalUrl;
            this.creativeLinks.isGoogleAdsUrlsVisible = selectedTextLink.isGoogleAdsUrlsVisible;
            this.isCreativeLinksDisplay = true;
            this.creativeLinks.affiliateLink = selectedTextLink.affiliateLink;
            this.creativeLinks.isCjAffiliateCampaign = this.isCjAffiliateCampaign;
        } else {
            this.showFailedAlert();
        }
    }

    customize( landingUrl: string, anchorText: string ) {
        this.campaignTabService.closeTabs();
        const selectedOriginalCreative:Item = new ItemGroup(anchorText, landingUrl);
        this.campaignTabService.selectCampaign( this.campaignId, this.campaignName, campaignTab.customCreatives, true, this.isCjAffiliateCampaign, landingUrl, '', anchorText , selectedOriginalCreative);
    }

    private showFailedAlert(){
        this.alertFailSwitch = !this.alertFailSwitch;
    }

    private closeCreativeLinks() {
        this.isCreativeLinksDisplay = false;
    }
}