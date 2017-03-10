import { Component } from '@angular/core';
import { Campaign } from '../../../../shared/models';
import { selfConversionRestriction } from '../../../../shared/constants';
import { CampaignService, SiteService, StringService } from '../../../../shared/services';

@Component( {
    templateUrl: 'affiliated-campaigns.component.html'
})

export class AffiliatedCampaignsComponent {
    selfConversionRestriction: any = selfConversionRestriction;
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