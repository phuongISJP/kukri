import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CreativeService, SiteService, CampaignTabService } from '../../../../../shared/services';
import { TextLink, BannerGroup, Banner } from '../../../../../shared/models';
import { campaignTab } from '../../../../../shared/constants';
import { TranslateService } from 'ng2-translate';

@Component( {
    templateUrl: 'list-banners.component.html'
})

export class ListBannersComponent {
    isLoading: boolean = false;
    isFailed: boolean = false;
    isCopied: boolean = false;
    copiedBanner: Banner = new Banner();
    campaignId: number;
    campaignName: string;
    bannerGroups: BannerGroup[];
    selectedBanners: Banner[];
    isCustomCreativeAvailable: boolean = false;
    isOpenSwitch: boolean = true;

    constructor(
        private creativeService: CreativeService,
        private siteService: SiteService,
        private campaignTabService: CampaignTabService,
        private route: ActivatedRoute,
        private translate: TranslateService ) { }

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
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    onCopy( isCopied: boolean, copiedBanner: Banner, copiedBannerGroup: BannerGroup ) {
        this.isFailed = false;
        this.isCopied = false;
        this.isOpenSwitch = !this.isOpenSwitch;

        if ( isCopied ) {
            this.copiedBanner.name = copiedBannerGroup.name;
            this.copiedBanner.width = copiedBanner.width;
            this.copiedBanner.height = copiedBanner.height;
            this.isCopied = true;
        } else {
            this.isFailed = true;
        }
    }
    
    customize( landingUrl: string, imageUrl: string ) {
        this.campaignTabService.closeTabs();
        this.campaignTabService.selectCampaign( this.campaignId, this.campaignName, campaignTab.customCreatives, true, landingUrl, imageUrl, '' );
    }
}