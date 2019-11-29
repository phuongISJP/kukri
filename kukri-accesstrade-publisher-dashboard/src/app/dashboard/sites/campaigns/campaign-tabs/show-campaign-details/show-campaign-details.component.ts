import { Component } from '@angular/core';
import { Response } from "@angular/http";
import { env } from '../../../../../../environments/environment';
import { localStorageName } from "../../../../../shared/constants/";
import { Campaign, PopupConfiguration, QuickLink } from '../../../../../shared/models';
import { CampaignService, SiteService, LocalStorageService, CountryService, CreativeService } from '../../../../../shared/services';
import {
    affiliationStatus,
    budgetType,
    ResponseMessageAfterApplyCampaign,
    ResponseStatusCodes,
    selfConversionRestriction
} from '../../../../../shared/constants';
import { TutorialUtil, ScreenUtil } from '../../../../../shared/utils';
import { tutorialStep } from "../../../../../shared/constants/tutorial";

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
    isApplicationConfirmationPopupAllowed: boolean;
    applicationConfirmationPopupConfiguration: PopupConfiguration;
    currencyCode: string;
    quickLinkUrl: string;
    alertFailSwitch: boolean;
    alertCopiedSwitch: boolean;
    private switchTutorial = true;
    private tutorialStep = tutorialStep;

    constructor( private campaignService: CampaignService, private siteService: SiteService,
            private localStorageService: LocalStorageService, private countryService: CountryService,
            private creativeService: CreativeService) {
    }

    ngOnInit() {
        this.isLoading = true;
        this.isApplicationConfirmationPopupAllowed = false;
        this.applicationConfirmationPopupConfiguration = new PopupConfiguration();
        this.campaignService.getCampaignDetails(this.siteService.getCurrentSiteId(), this.campaignId)
            .subscribe((campaign: Campaign) => {
                this.campaign = campaign;
                this.campaign.displayDescription = this.getDisplayDescription( 
                        this.campaign.description, this.campaign.englishDescription );
                this.removeCategoryRewardWithoutName();
                this.setCurrency();
                this.isLoading = false;
                if ( campaign.affiliationStatus == affiliationStatus.approved ) {
                    this.isLoading = true;
                    this.creativeService.getQuickLink( this.siteService.getCurrentSiteId(), this.campaignId )
                        .subscribe(( quickLink: QuickLink ) => {
                            this.quickLinkUrl = quickLink.affiliateLink;
                            this.isLoading = false;
                        }, error => {
                            this.isFailed = true;
                            this.isLoading = false;
                        });
                }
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
        this.applicationConfirmationPopupConfiguration = this.campaignService.getApplicationConfirmationPopupConfiguration();
        this.isApplicationConfirmationPopupAllowed = true;
    }

    handleApplicationConfirmationPopupResult( isConfirmed: boolean ): void {
        this.isApplicationConfirmationPopupAllowed = false;
        if ( isConfirmed ) {
            this.apply();
        }
    }

    getDisplayDescription( description: string, englishDescription: string ): string {
        return ( ( description && this.getLocalCountryCode().toLowerCase() ==
            this.localStorageService.getStringItem(
                localStorageName.locale ) ) || !englishDescription ) ?
                        description : englishDescription;
    }

    getLocalCountryCode(): string {
        return env.countryCode;
    }

    setCurrency(): void {
        this.countryService.getCurrency().subscribe(
            ( currency: string ) => {
                this.currencyCode = currency;
            }
        );
    }

    onCopy( isCopied: boolean ) {
        if ( isCopied ) {
            this.showCopiedAlert();
        } else {
            this.showFailedAlert();
        }
    }
    
    showFailedAlert(){
        this.alertFailSwitch = !this.alertFailSwitch;
    }

    showCopiedAlert(){
        this.alertCopiedSwitch = !this.alertCopiedSwitch;
    }
    
    goToStep( step: string, event: {} = {} ) {
        this.switchTutorial = !this.switchTutorial;
        console.log(step)
    }

    isAvailableTutorial( step: string ): boolean {
        return TutorialUtil.isTutorialAvailable( step );
    }
    

    endTutorial() {
        TutorialUtil.disableTutorial();
    }
}