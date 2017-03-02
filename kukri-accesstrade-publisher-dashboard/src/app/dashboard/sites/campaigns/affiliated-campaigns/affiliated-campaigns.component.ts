import { Component } from '@angular/core';
import { Campaign } from '../../../../shared/models';
import { CampaignService, SiteService, StringService } from '../../../../shared/services';

@Component( {
    templateUrl: 'affiliated-campaigns.component.html',
    providers: [CampaignService]
})

export class AffiliatedCampaignsComponent {
    campaigns: Campaign[] = [];
    keyword: string;
    isLoading: boolean;
    isFailed: boolean;

    constructor( private campaignService: CampaignService, private siteService: SiteService, private stringService: StringService ) { }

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
}