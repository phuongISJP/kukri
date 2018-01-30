import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CreativeService, SiteService, CampaignTabService } from '../../../../../shared/services';
import { TextLink } from '../../../../../shared/models';
import { campaignTab } from '../../../../../shared/constants';
import { TranslateService } from 'ng2-translate';

@Component( {
    templateUrl: 'list-text-links.component.html'
})

export class ListTextLinksComponent {
    isLoading: boolean = false;
    isFailed: boolean = false;
    isCopied: boolean = false;
    copiedTextLink: TextLink = new TextLink();
    campaignId: number;
    campaignName: string;
    textLinks: TextLink[];
    isCustomCreativeAvailable: boolean = false;
    alertSwitch: boolean = true;

    constructor(
        private creativeService: CreativeService,
        private siteService: SiteService,
        private campaignTabService: CampaignTabService,
        private route: ActivatedRoute,
        private translate: TranslateService ) { }

    ngOnInit() {
        this.isLoading = true;

        this.creativeService.listTextLinks( this.siteService.getCurrentSiteId(), this.campaignId )
            .subscribe(( textLinks: TextLink[] ) => {
                this.textLinks = textLinks;
                this.isLoading = false;
            }, error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    onCopy( isCopied: boolean, copiedTextLink: TextLink ) {
        this.isFailed = false;
        this.isCopied = false;
        this.alertSwitch = !this.alertSwitch;

        if ( isCopied ) {
            this.copiedTextLink = copiedTextLink;
            this.isCopied = true;
        } else {
            this.isFailed = true;
        }
    }

    customize( landingUrl: string, caption: string ) {
        this.campaignTabService.closeTabs();
        this.campaignTabService.selectCampaign( this.campaignId, this.campaignName, campaignTab.customCreatives, true, landingUrl, '', caption );
    }
}