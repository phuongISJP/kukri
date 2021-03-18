import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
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
    templateUrl: 'available-campaigns.component.html'
})

export class AvailableCampaignsComponent extends MultiCampaignApplicationComponent {
    keyword: string;
    campaignTab: any = campaignTab;
    constructor(
        protected route: ActivatedRoute,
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
        this.route.params.subscribe( params => {
            let campaignId: number = parseInt( params['id'] );
            let keyword = params['name'];

            this.campaignService.listUnaffiliatedCampaigns( this.siteService.getCurrentSiteId() ).subscribe(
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