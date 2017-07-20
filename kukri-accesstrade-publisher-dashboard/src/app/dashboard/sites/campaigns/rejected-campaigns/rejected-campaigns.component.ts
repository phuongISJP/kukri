import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Campaign, PopupConfiguration } from '../../../../shared/models';
import {
    CampaignService,
    SiteService,
    CampaignTabService,
} from '../../../../shared/services';
import {
    selfConversionRestriction,
    campaignTab,
} from '../../../../shared/constants';
import { TranslateService } from 'ng2-translate';
import { CampaignsBaseComponent } from "../campaign-base/campaign-base.component";

@Component( {
    templateUrl: 'rejected-campaigns.component.html'
})

export class RejectedCampaignsComponent extends CampaignsBaseComponent{
    selfConversionRestriction: any = selfConversionRestriction;
    campaignTab: any = campaignTab;
    campaigns: Campaign[];
    keyword: string;
    isLoading: boolean;
    isFailed: boolean;
    isApplied: boolean;
    responseMessage: string;
    isApplicationConfirmationPopupAllowed: boolean;
    applicationConfirmationPopupConfiguration: PopupConfiguration;

    constructor(
        protected campaignTabService: CampaignTabService,
        protected route: ActivatedRoute,
        protected campaignService: CampaignService,
        protected siteService: SiteService,
        protected translate: TranslateService ) {
        super( siteService, campaignService, campaignTabService );
    }

    ngOnInit() {
        this.isLoading = true;
        this.isApplicationConfirmationPopupAllowed = false;
        this.applicationConfirmationPopupConfiguration = new PopupConfiguration();
        this.campaignService.listRejectedCampaigns( this.siteService.getCurrentSiteId() ).subscribe(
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