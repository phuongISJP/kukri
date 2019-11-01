import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {
    CampaignService,
    CampaignTabService,
    CountryService,
    SiteService
} from '../../../../shared/services';
import { TranslateService } from 'ng2-translate';


import { campaignTab } from "../../../../shared/constants/campaigns";
import { MultiCampaignApplicationComponent } from "../campaign-base/multi-campaign-application.component";

@Component( {
    templateUrl: 'recommended-campaigns.component.html'
})

export class RecommendedCampaignsComponent extends MultiCampaignApplicationComponent {
    keyword: string;
    campaignTab: any = campaignTab;
    constructor(
        protected route: ActivatedRoute,
        protected campaignService: CampaignService,
        protected siteService: SiteService,
        protected campaignTabService: CampaignTabService,
        protected countryService: CountryService,
        private translate: TranslateService) {
        super(siteService, campaignService, campaignTabService, countryService);
    }

    ngOnInit() {
        this.isLoading = true;
        this.route.params.subscribe( params => {
            let campaignId: number = parseInt( params['id'] );
            let keyword = params['name'];

            this.campaignService.listRecommendedCampaigns( this.siteService.getCurrentSiteId() ).subscribe(
                ( response: any ) => {
                    this.campaigns = response.content;
                    this.setCurrency();
                    if ( campaignId && keyword ) {
                        this.showCampaign( campaignId, keyword, this.campaignTab.details );
                    }

                    this.isLoading = false;
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            );
        });
    }

}