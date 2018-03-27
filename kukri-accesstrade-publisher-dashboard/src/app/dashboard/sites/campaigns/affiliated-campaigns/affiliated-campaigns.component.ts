import { Component } from '@angular/core';
import { Campaign } from '../../../../shared/models';
import {
    CampaignService,
    CampaignTabService,
    SiteService
} from '../../../../shared/services';
import { campaignTab } from '../../../../shared/constants';

@Component( {
    templateUrl: 'affiliated-campaigns.component.html'
})

export class AffiliatedCampaignsComponent {
    campaignTab: any = campaignTab;
    campaigns: Campaign[];
    keyword: string;
    isLoading: boolean;
    isFailed: boolean;
    readonly isAffiliated: boolean = true;

    constructor( private campaignService: CampaignService, private siteService: SiteService,
                 private campaignTabService: CampaignTabService ) {
    }

    ngOnInit() {
        this.isLoading = true;

        this.campaignService.listAffiliatedCampaigns( this.siteService.getCurrentSiteId() ).subscribe(
            ( campaigns: Campaign[] ) => {
                this.campaigns = campaigns;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    showCampaign( id: number, name: string, tab: string ) {
        this.campaignTabService.selectCampaign( id, name, tab, this.isAffiliated );
    }

}
