import { Response } from "@angular/http";
import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Campaign, PopupConfiguration } from '../../../../../shared/models';
import { CampaignService, SiteService, LocalizationService } from '../../../../../shared/services';
import {
    affiliationStatus,
    selfConversionRestriction,
    budgetType,
    ResponseMessageAfterApplyCampaign,
    ResponseStatusCodes,
    defaultPopupActionsButtonName,
    defaultPopupOptions
} from '../../../../../shared/constants';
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
    isPopupConfirmationApplicationAllowed: boolean;
    popupConfirmationApplicationConfiguration: PopupConfiguration;

    constructor(private campaignService: CampaignService, private siteService: SiteService, private router: Router, private route: ActivatedRoute, private translate: TranslateService, private localizationService: LocalizationService) {
    }

    ngOnInit() {
        this.isLoading = true;
        this.isPopupConfirmationApplicationAllowed = false;
        this.popupConfirmationApplicationConfiguration = new PopupConfiguration();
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

    setMessageAfterApplyCampaign( status: number ): void {
        this.responseMessage = ResponseMessageAfterApplyCampaign[status]? ResponseMessageAfterApplyCampaign[status] : ResponseMessageAfterApplyCampaign.unknown;
        if( status == ResponseStatusCodes.ok || status == ResponseStatusCodes.accepted )
        {
            this.isFailed = false;
            this.isApplied = true;
        } else {
            this.isFailed = true;
            this.isLoading = false;
        }
    }

    showConfirmationBeforeApplying(): void {
        this.popupConfirmationApplicationConfiguration = new PopupConfiguration();
        this.popupConfirmationApplicationConfiguration.title = defaultPopupOptions.confirmationTitle;
        this.popupConfirmationApplicationConfiguration.message = defaultPopupOptions.confirmationCampaignApplicationMessage;
        this.popupConfirmationApplicationConfiguration.actionConfirmationButtonName = "yes";
        this.popupConfirmationApplicationConfiguration.actionCancellationButtonName = "no";
        this.isPopupConfirmationApplicationAllowed = true;
    }

    popupConfirmationApplicationResult(isConfirmed: boolean): void {
        this.isPopupConfirmationApplicationAllowed = false;
        if(isConfirmed){
            this.apply();
        }
    }

}