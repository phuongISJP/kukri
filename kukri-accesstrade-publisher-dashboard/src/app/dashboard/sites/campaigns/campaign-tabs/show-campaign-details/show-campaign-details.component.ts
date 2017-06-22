import { Response } from "@angular/http";
import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Campaign } from '../../../../../shared/models';
import { CampaignService, SiteService } from '../../../../../shared/services';
import { affiliationStatus, selfConversionRestriction, budgetType, ResponseMessageAfterApplyCampaign, ResponseStatusCodes } from '../../../../../shared/constants';
import { TranslateService } from 'ng2-translate';

@Component( {
    templateUrl: 'show-campaign-details.component.html'
})

export class ShowCampaignDetailsComponent {
    isLoading: boolean = false;
    isFailed: boolean = false;
    isApplied: boolean;
    campaignId: number;
    campaign: Campaign;
    affiliationStatus: any = affiliationStatus;
    selfConversionRestriction: any = selfConversionRestriction;
    budgetType: any = budgetType;
    responseMessage: string;

    constructor(private campaignService: CampaignService, private siteService: SiteService, private router: Router, private route: ActivatedRoute, private translate: TranslateService) {
    }

    ngOnInit() {
        this.isLoading = true;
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
                    this.responseMessage = ResponseMessageAfterApplyCampaign.msgUnknownCode;
                    this.isFailed = true;
                    this.isLoading = false;
                }
            },
            (error: Response) => {
                this.setMessageAfterApplyCampaign(error.status);
            }
        );
    }

    setMessageAfterApplyCampaign( status: number ): void {
        switch (status) {
            case ResponseStatusCodes.OK200:
                this.responseMessage = ResponseMessageAfterApplyCampaign.msg200Code;
                this.isFailed = false;
                this.isApplied = true;
                break;
            case ResponseStatusCodes.OK202:
                this.responseMessage = ResponseMessageAfterApplyCampaign.msg202Code;
                this.isFailed = false;
                this.isApplied = true;
                break;
            case ResponseStatusCodes.badRequest400:
                this.responseMessage = ResponseMessageAfterApplyCampaign.msg400Code;
                this.isFailed = true;
                this.isApplied = false;
                break;
            default:
                this.responseMessage = ResponseMessageAfterApplyCampaign.msgUnknownCode;
                this.isFailed = true;
                this.isLoading = false;
                break;
        }
    }
}