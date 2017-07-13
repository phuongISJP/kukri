import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Campaign, PopupConfiguration } from '../../../../shared/models';
import { CampaignService, SiteService, CampaignTabService, LocalizationService } from '../../../../shared/services';
import {
    selfConversionRestriction,
    campaignTab,
    ResponseStatusCodes,
    ResponseMessageAfterApplyCampaign,
    defaultPopupOptions,
    defaultPopupActionsButtonName
} from '../../../../shared/constants';
import { TranslateService } from 'ng2-translate';
import {Response} from "@angular/http";

@Component( {
    templateUrl: 'available-campaigns.component.html'
})

export class AvailableCampaignsComponent {
    selfConversionRestriction: any = selfConversionRestriction;
    campaignTab: any = campaignTab;
    campaigns: Campaign[];
    keyword: string;
    isLoading: boolean;
    isFailed: boolean;
    isApplied: boolean;
    responseMessage: string;
    isPopupConfirmationApplicationAllowed: boolean;
    popupConfirmationApplicationConfiguration: PopupConfiguration;

    constructor(
        private campaignTabService: CampaignTabService,
        private router: Router,
        private route: ActivatedRoute,
        private campaignService: CampaignService,
        private siteService: SiteService,
        private translate: TranslateService,
        private localizationService: LocalizationService) { }

    ngOnInit() {
        this.isLoading = true;
        this.isPopupConfirmationApplicationAllowed = false;
        this.popupConfirmationApplicationConfiguration = new PopupConfiguration();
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

    showCampaign( id: number, name: string, tab: string ) {
        this.campaignTabService.selectCampaign( id, name, tab );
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