import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PopupConfiguration } from '../../../../shared/models';
import { CampaignService, SiteService, CampaignTabService } from '../../../../shared/services';
import { TranslateService } from 'ng2-translate';
import { CampaignsBaseOperations } from "../campaign-base/campaign-base.component";
import { campaignTab } from "../../../../shared/constants/campaigns";

@Component( {
    templateUrl: 'available-campaigns.component.html'
})

export class AvailableCampaignsComponent extends CampaignsBaseOperations{
    keyword: string;
    campaignTab: any = campaignTab;
    constructor(
        protected route: ActivatedRoute,
        protected campaignService: CampaignService,
        protected siteService: SiteService,
        protected campaignTabService: CampaignTabService,
        private translate: TranslateService) {
        super(siteService, campaignService, campaignTabService);
    }

    ngOnInit() {
        this.isLoading = true;

        this.isApplicationConfirmationPopupAllowed = false;
        this.applicationConfirmationPopupConfiguration = new PopupConfiguration();
        this.route.params.subscribe( params => {
            let campaignId: number = parseInt( params['id'] );
            let keyword = params['name'];
            
            this.campaignService.listUnaffiliatedCampaigns( this.siteService.getCurrentSiteId() ).subscribe(
                ( response: any ) => {
                    this.campaigns = response.content;
                    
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