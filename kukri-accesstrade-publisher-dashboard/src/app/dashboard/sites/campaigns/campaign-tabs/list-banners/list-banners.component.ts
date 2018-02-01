import { Component } from '@angular/core';
import {
    CampaignTabService,
    CreativeService,
    SiteService
} from '../../../../../shared/services';
import { Banner, BannerGroup } from '../../../../../shared/models';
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
    alertCopiedSwitch: boolean;
    alertFailSwitch: boolean;

    constructor(
        private creativeService: CreativeService,
        private siteService: SiteService,
        private campaignTabService: CampaignTabService ) { }

    ngOnInit() {
        this.isLoading = true;
        this.creativeService.listBanners( this.siteService.getCurrentSiteId(), this.campaignId )
            .subscribe(( bannerGroups: BannerGroup[] ) => {
                this.bannerGroups = bannerGroups;
                this.selectedBanners = new Array(this.bannerGroups.length);
             
                for ( let i: number = 0; i < this.bannerGroups.length; i++ ) {
                    if ( this.bannerGroups[i].creatives && this.bannerGroups[i].creatives.length > 0 ) {
                        this.selectedBanners[i] = this.bannerGroups[i].creatives[0];
                    }
                }
                
                this.isLoading = false;
            }, error => {
                this.showFailedAlert();
                this.isLoading = false;
            });
    }

    onCopy( isCopied: boolean, copiedBanner: Banner, copiedBannerGroup: BannerGroup ) {

        if ( isCopied ) {
            this.copiedBanner.name = copiedBannerGroup.name;
            this.copiedBanner.width = copiedBanner.width;
            this.copiedBanner.height = copiedBanner.height;
            this.showCopiedAlert();
        } else {
            this.showFailedAlert();
        }
    }
    
    customize( landingUrl: string, imageUrl: string ) {
        this.campaignTabService.closeTabs();
        this.campaignTabService.selectCampaign( this.campaignId, this.campaignName, campaignTab.customCreatives, true, landingUrl, imageUrl, '' );
    }

    private showFailedAlert(){
        this.alertFailSwitch = !this.alertFailSwitch;
    }

    private showCopiedAlert(){
        this.alertCopiedSwitch = !this.alertCopiedSwitch;
    }
}