import { Component } from '@angular/core';
import { Response } from "@angular/http";
import { ActivatedRoute } from '@angular/router';
import { Campaign, PopupConfiguration } from '../../../../../shared/models';
import { CampaignService, SiteService, CampaignTabService } from '../../../../../shared/services';
import {
    affiliationStatus,
    selfConversionRestriction,
    budgetType,
    ResponseMessageAfterApplyCampaign
} from '../../../../../shared/constants';
import { TranslateService } from 'ng2-translate';
import { CampaignsBaseComponent } from "../../campaign-base/campaign-base.component";

@Component( {
    templateUrl: 'show-campaign-details.component.html'
})

export class ShowCampaignDetailsComponent extends CampaignsBaseComponent{
    campaignId: number;
    campaign: Campaign;
    affiliationStatus: any = affiliationStatus;
    selfConversionRestriction: any = selfConversionRestriction;
    budgetType: any = budgetType;
    responseMessage: string;
    isApplicationConfirmationPopupAllowed: boolean;
    applicationConfirmationPopupConfiguration: PopupConfiguration;

    constructor(
        protected campaignService: CampaignService,
        protected siteService: SiteService,
        protected route: ActivatedRoute,
        protected translate: TranslateService,
        protected campaignTabService: CampaignTabService) {
        super(siteService, campaignService, campaignTabService);
    }

    ngOnInit() {
        this.isLoading = true;
        this.isApplicationConfirmationPopupAllowed = false;
        this.applicationConfirmationPopupConfiguration = new PopupConfiguration();
        this.campaignService.getCampaignDetails(this.siteService.getCurrentSiteId(), this.campaignId)
            .subscribe((campaign: Campaign) => {
                this.campaign = campaign;
                this.removeCategoryRewardWithoutName();
                this.isLoading = false;
            }, error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    removeCategoryRewardWithoutName() {
        if (this.campaign.categoryRewards) {
            for (let index: number = 0; index < this.campaign.categoryRewards.length; index++) {
                if (!this.campaign.categoryRewards[index].name) {
                    this.campaign.categoryRewards.splice(index, 1);
                    index--;
                }
            }
        }
    }

    apply() {
        this.isLoading = true;
        this.isApplied = false;
        this.isFailed = false;

        let siteId = this.siteService.getCurrentSiteId();
        let selectedCampaignIds: number[] = [this.campaignId];

        this.campaignService.applyCampaignsAndGetResponseStatus( siteId, selectedCampaignIds ).subscribe(
            ( responseStatus: number ) => {
                if ( responseStatus ) {
                    this.setMessageAfterApplyCampaign(responseStatus);
                    this.ngOnInit();
                } else {
                    this.responseMessage = ResponseMessageAfterApplyCampaign.unknown;
                    this.isFailed = true;
                    this.isLoading = false;
                }
            },
            (error: Response) => {
                this.setMessageAfterApplyCampaign(error.status);
            }
        );
    }
}