import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Campaign } from '../../../../shared/models';
import {
    CampaignService,
    SiteService,
    CampaignTabService,
    LocalStorageService,
    PublisherAccountService
} from '../../../../shared/services';
import { campaignTab } from '../../../../shared/constants';
import { TranslateService } from '@ngx-translate/core';
import { MultiCampaignApplicationComponent } from "../campaign-base/multi-campaign-application.component";

@Component( {
    templateUrl: 'rejected-campaigns.component.html'
})

export class RejectedCampaignsComponent extends MultiCampaignApplicationComponent {
    keyword: string;
    campaignTab: any = campaignTab;

    constructor(
        protected campaignTabService: CampaignTabService,
        protected route: ActivatedRoute,
        protected campaignService: CampaignService,
        protected siteService: SiteService,
        protected translate: TranslateService,
        protected localStorageService: LocalStorageService,
        protected publisherAccountService: PublisherAccountService) {
        super( siteService, campaignService, campaignTabService, localStorageService, publisherAccountService );
    }

    ngOnInit() {
        this.isLoading = true;
        this.campaignService.listRejectedCampaigns( this.siteService.getCurrentSiteId(), "", null, null, null ).subscribe(
            ( campaigns: Campaign[] ) => {
                this.campaigns = campaigns;
                this.setCurrency();
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }
}