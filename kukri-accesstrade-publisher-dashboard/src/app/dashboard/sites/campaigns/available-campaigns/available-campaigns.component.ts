import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Campaign, PopupConfiguration } from '../../../../shared/models';
import { CampaignService, SiteService, CampaignTabService } from '../../../../shared/services';
import {
    selfConversionRestriction,
    campaignTab,
} from '../../../../shared/constants';
import { TranslateService } from 'ng2-translate';
import { CampaignsBaseComponent } from "../campaign-base/campaign-base.component";

@Component( {
    templateUrl: 'available-campaigns.component.html'
})

export class AvailableCampaignsComponent extends CampaignsBaseComponent{
    selfConversionRestriction: any = selfConversionRestriction;
    campaignTab: any = campaignTab;
    campaigns: Campaign[];
    keyword: string;
    responseMessage: string;
    isApplicationConfirmationPopupAllowed: boolean;
    applicationConfirmationPopupConfiguration: PopupConfiguration;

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