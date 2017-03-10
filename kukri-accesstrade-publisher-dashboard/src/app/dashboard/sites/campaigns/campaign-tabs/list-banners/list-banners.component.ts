import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CampaignService, SiteService } from '../../../../../shared/services';
import { TextLink, BannerGroup, Banner } from '../../../../../shared/models';

@Component( {
    templateUrl: 'list-banners.component.html'
})

export class ListBannersComponent {
    isLoading: boolean = false;
    isFailed: boolean = false;
    isCopied: boolean;
    copiedBanner: Banner = new Banner();
    campaignId: number;
    bannerGroups: BannerGroup[] = [];

    constructor( private campaignService: CampaignService, private siteService: SiteService, private route: ActivatedRoute ) { }

    ngOnInit() {
        this.isLoading = true;

        this.route.parent.params
            .flatMap( params => {
                this.campaignId = parseInt( params['campaignId'] );
                return this.campaignService.listBanners( this.siteService.getCurrentSiteId(), this.campaignId );
            })
            .subscribe(( bannerGroups: BannerGroup[] ) => {
                this.bannerGroups = bannerGroups;
                this.isLoading = false;
            }, error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    onCopy( isCopied: boolean, copiedBanner: Banner ) {
        this.isFailed = false;
        this.isCopied = false;

        if ( isCopied ) {
            this.copiedBanner = copiedBanner;
            this.isCopied = true;
        } else {
            this.isFailed = true;
        }
    }
}