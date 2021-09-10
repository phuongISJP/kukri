import { Component } from '@angular/core';
import {
    CampaignTabService,
    CreativeService,
    SiteService
} from '../../../../../shared/services';
import { Banner, BannerGroup, CreativeLinks, Item, ItemGroup } from '../../../../../shared/models';
import { campaignTab } from '../../../../../shared/constants';

@Component( {
    templateUrl: 'list-banners.component.html'
})

export class ListBannersComponent {
    isLoading: boolean = false;
    copiedBanner: Banner = new Banner();
    campaignId: number;
    campaignName: string;
    bannerGroups: BannerGroup[];
    selectedBanners: Banner[];
    isCustomCreativeAvailable: boolean = false;
    alertFailSwitch: boolean;
    creativeLinks: CreativeLinks;
    isCreativeLinksDisplay: boolean;
    isCjAffiliateCampaign: boolean;

    constructor(
        private creativeService: CreativeService,
        private siteService: SiteService,
        private campaignTabService: CampaignTabService ) { }

    ngOnInit() {
        this.isLoading = true;
        this.isCreativeLinksDisplay = false;
        this.creativeLinks = new CreativeLinks();
        this.creativeService.listBanners( this.siteService.getCurrentSiteId(), this.campaignId )
            .subscribe(( bannerGroups: BannerGroup[] ) => {
                this.bannerGroups = bannerGroups;
                this.selectedBanners = this.bannerGroups.map( bannerGroup => bannerGroup.creatives.find( c => c.imageUrl === bannerGroup.imageUrl ) || bannerGroup.creatives[0] );
                this.isLoading = false;
            }, error => {
                this.showFailedAlert();
                this.isLoading = false;
            });
    }

    showCreativeLinks( isSelected: boolean, selectedBanner: Banner, selectedBannerGroup: BannerGroup ) {
        if ( isSelected ) {
            this.creativeLinks = new CreativeLinks();
            this.creativeLinks.title = selectedBannerGroup.name;
            this.creativeLinks.imageLink = selectedBanner.imageLink;
            this.creativeLinks.trackingTemplate = selectedBanner.trackingTemplate;
            this.creativeLinks.finalUrl = selectedBanner.finalUrl;
            this.creativeLinks.isGoogleAdsUrlsVisible = selectedBanner.isGoogleAdsUrlsVisible;
            this.isCreativeLinksDisplay = true;
            this.creativeLinks.affiliateLink = selectedBanner.affiliateLink;
            this.creativeLinks.isCjAffiliateCampaign = this.isCjAffiliateCampaign;
        } else {
            this.showFailedAlert();
        }
    }
    
    customize( landingUrl: string, imageUrl: string , bannerGroupName: string) {
        this.campaignTabService.closeTabs();
        const selectedOriginalCreative:Item = new ItemGroup(bannerGroupName, landingUrl);
        this.campaignTabService.selectCampaign( this.campaignId, this.campaignName, campaignTab.customCreatives, true, this.isCjAffiliateCampaign, landingUrl, imageUrl, '', selectedOriginalCreative );
    }

    private showFailedAlert(){
        this.alertFailSwitch = !this.alertFailSwitch;
    }

    private closeCreativeLinks() {
        this.isCreativeLinksDisplay = false;
    }
}