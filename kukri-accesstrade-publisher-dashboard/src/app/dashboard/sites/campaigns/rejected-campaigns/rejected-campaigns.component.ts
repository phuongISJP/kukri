import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Campaign, PopupConfiguration } from '../../../../shared/models';
import {
    CampaignService,
    SiteService,
    CampaignTabService,
    LocalizationService
} from '../../../../shared/services';
import {
    selfConversionRestriction,
    campaignTab,
    ResponseStatusCodes,
    ResponseMessageAfterApplyCampaign,
    defaultPopupOptions,
    defaultPopupActionsButtonName
} from '../../../../shared/constants';
import { TranslateService } from 'ng2-translate';
import { Response } from "@angular/http";

@Component( {
    templateUrl: 'rejected-campaigns.component.html'
})

export class RejectedCampaignsComponent {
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

    constructor( private campaignTabService: CampaignTabService,
                 private router: Router,
                 private route: ActivatedRoute,
                 private campaignService: CampaignService,
                 private siteService: SiteService,
                 private translate: TranslateService,
                 private localizationService: LocalizationService) { }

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

    apply() {
        this.isLoading = true;
        this.isApplied = false;
        this.isFailed = false;
        
        let siteId = this.siteService.getCurrentSiteId();
        let selectedCampaignIds: number[] = [];

        for ( let i: number = 0; i < this.campaigns.length; i++ ) {
            if ( this.campaigns[i].isSelected ) {
                selectedCampaignIds.push( this.campaigns[i].id );
            }
        }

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

    showCampaign(id: number, name: string, tab: string) {
        this.campaignTabService.selectCampaign(id, name, tab);
    }

    showConfirmationBeforeApplying(): void {
        this.applicationConfirmationPopupConfiguration = new PopupConfiguration();
        this.applicationConfirmationPopupConfiguration.title = defaultPopupOptions.confirmationTitle;
        this.applicationConfirmationPopupConfiguration.message = defaultPopupOptions.affiliateApplicationConfirmationMessage;
        this.applicationConfirmationPopupConfiguration.actionConfirmationButtonName = "yes";
        this.applicationConfirmationPopupConfiguration.actionCancellationButtonName = "no";
        this.isApplicationConfirmationPopupAllowed = true;
    }

    applicationConfirmationPopupResult(isConfirmed: boolean): void {
        this.isApplicationConfirmationPopupAllowed = false;
        if(isConfirmed){
            this.apply();
        }
    }

}