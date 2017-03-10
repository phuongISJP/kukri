import { Component } from '@angular/core';
import { Campaign } from '../../../../shared/models';
import { CampaignService, SiteService } from '../../../../shared/services';
import { selfConversionRestriction } from '../../../../shared/constants';

@Component( {
    templateUrl: 'applied-campaigns.component.html'
})

export class AppliedCampaignsComponent {
    selfConversionRestriction: any = selfConversionRestriction;
    campaigns: Campaign[] = [];
    keyword: string;
    isLoading: boolean;
    isFailed: boolean;

    constructor( private campaignService: CampaignService, private siteService: SiteService ) { }

    ngOnInit() {
        this.isLoading = true;
    
        this.campaignService.listAppliedCampaigns( this.siteService.getCurrentSiteId() ).subscribe(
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