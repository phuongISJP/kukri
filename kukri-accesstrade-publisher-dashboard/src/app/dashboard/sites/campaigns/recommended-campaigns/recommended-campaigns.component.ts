import { Component } from '@angular/core';
import { Campaign } from '../../../../shared/models';
import {
    CampaignService,
    CampaignTabService,
    SiteService,
    LocalStorageService,
    PublisherAccountService
} from '../../../../shared/services';
import { TranslateService } from '@ngx-translate/core';
import { campaignTab } from "../../../../shared/constants/campaigns";
import { MultiCampaignApplicationComponent } from "../campaign-base/multi-campaign-application.component";

@Component( {
    templateUrl: 'recommended-campaigns.component.html'
})

export class RecommendedCampaignsComponent extends MultiCampaignApplicationComponent {
    keyword: string;
    campaignTab: any = campaignTab;
    constructor(
        protected campaignService: CampaignService,
        protected siteService: SiteService,
        protected campaignTabService: CampaignTabService,
        private translate: TranslateService,
        protected localStorageService: LocalStorageService,
        protected publisherAccountService: PublisherAccountService) {
        super(siteService, campaignService, campaignTabService, localStorageService, publisherAccountService);
    }

    ngOnInit() {
        this.isLoading = true;

        this.campaignService.listRecommendedCampaigns( this.siteService.getCurrentSiteId() ).subscribe(
                ( response: any ) => {
                    this.campaigns = response.content;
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