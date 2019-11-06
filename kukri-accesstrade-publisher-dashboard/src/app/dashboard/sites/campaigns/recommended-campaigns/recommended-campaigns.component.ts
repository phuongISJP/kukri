import { Component } from '@angular/core';
import { Campaign } from '../../../../shared/models';
import {
    CampaignService,
    CampaignTabService,
    CountryService,
    SiteService
} from '../../../../shared/services';
import { TranslateService } from 'ng2-translate';
import { campaignTab } from "../../../../shared/constants/campaigns";
import { CampaignSearchBaseComponent } from "../campaign-base";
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
        protected countryService: CountryService,
        private translate: TranslateService) {
        super(siteService, campaignService, campaignTabService, countryService);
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