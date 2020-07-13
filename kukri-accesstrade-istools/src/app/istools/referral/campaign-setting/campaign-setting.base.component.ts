import { ActivatedRoute } from "@angular/router";
import { OnInit } from "@angular/core";
import {
    ReferralActionModel,
    ReferralActionModule,
    ReferralCampaignSettingModel
} from "../../../shared/models";
import { CampaignService, CountryService } from "../../../shared/services/common";
import { newLineHtml } from "../../../shared/constants";

export class CampaignSettingBaseComponent implements OnInit {

    prefixErrorMessage: string = 'Failed to show the referral campaign settings. Please try again.';
    errorAlertSwitch: boolean = false;
    successAlertSwitch: boolean = false;
    isDetailsPage: boolean = false;
    selectedCountryCode: string;
    isDeliveryEnabled: boolean;
    isPermittedToEdit: boolean = false;
    errorMessage: string = '';
    successMessage: string = '';
    alertSwitch: boolean = false;
    campaignName: string = '';

    isLoading: boolean;
    isFailed: boolean = false;
    isCountrySelectionEnabled: boolean;

    referralCampaignSetting: ReferralCampaignSettingModel;
    referralActionsClick: ReferralActionModel[] = [];
    referralActionsApprovedConversions: ReferralActionModel[] = [];
    referralActionsApprovedPublisherReward: ReferralActionModel[] = [];

    isEditPage: boolean = false;
    numberReferralActionsAllowed: number = 10;

    constructor( protected activatedRoute: ActivatedRoute, protected countryService: CountryService, protected  campaignService: CampaignService) {

    }

    ngOnInit() {
        this.setReferralSetting();
    }

    setReferralSetting() {
        this.countryService.getStaffCountryCode()
            .subscribe(
                countryCode => {
                    this.selectedCountryCode = countryCode;
                    this.setCampaignReferralSetting();
                }
            );
    }

    extractRefereeActions() {
        this.referralActionsClick = this.getReferralActionBy( ReferralActionModule.CLICKS );
        this.referralActionsApprovedConversions = this.getReferralActionBy( ReferralActionModule.APPROVED_CONVERSIONS );
        this.referralActionsApprovedPublisherReward = this.getReferralActionBy( ReferralActionModule.APPROVED_PUBLISHER_REWARD );
        if ( this.isEditPage ) {
            this.increaseActionsElements();
        }
    }

    getReferralActionBy( actionName: string ): ReferralActionModel[] {
        let referralAction: ReferralActionModel[] = [];
        if ( this.referralCampaignSetting && this.referralCampaignSetting.refereeActions && this.referralCampaignSetting.refereeActions.length > 0 ) {
            this.referralCampaignSetting.refereeActions
                .forEach( action => {
                        if ( action.action == actionName ) {
                            referralAction.push( action );
                        }
                    }
                )
        }
        return referralAction;
    }

    setCampaignReferralSetting() {
        if ( this.selectedCountryCode ) {
            this.isLoading = true;
            this.campaignService.getCampaignReferralSetting( this.selectedCountryCode )
                .subscribe(
                    response => {
                        this.referralCampaignSetting = response;
                        this.extractRefereeActions();
                        this.setCampaignName( this.referralCampaignSetting.campaignId );
                        this.errorMessage = '';
                        this.isLoading = false;
                    },
                    error => {
                        this.referralCampaignSetting = null;
                        this.setErrorLogMessage( this.prefixErrorMessage + newLineHtml + newLineHtml + error.message );
                        this.isLoading = false;
                    }
                );
        }
    }

    setCampaignName( campaignId: number ): void {
        this.campaignService.getCampaignName( campaignId )
            .subscribe( campaignName => {
                    this.campaignName = campaignName;
                },
                error => {
                    this.setErrorLogMessage('Campaign Name not found')
                }
            );
    }

    setErrorLogMessage( message: string ) {
        this.alertSwitch = !this.alertSwitch;
        this.errorMessage = message;
        this.successMessage = '';
    }

    setSuccessMessage( message: string ) {
        this.alertSwitch = !this.alertSwitch;
        this.successMessage = message;
        this.errorMessage = '';
    }

    increaseActionsElements() {
        this.increaseActionElementsToMax( this.referralActionsClick, ReferralActionModule.CLICKS );
        this.increaseActionElementsToMax( this.referralActionsApprovedConversions, ReferralActionModule.APPROVED_CONVERSIONS );
        this.increaseActionElementsToMax( this.referralActionsApprovedPublisherReward, ReferralActionModule.APPROVED_PUBLISHER_REWARD );
    }

    increaseActionElementsToMax( referralActionDetails: ReferralActionModel[], actionName: string ) {

        let referralActionSize: number = (referralActionDetails && referralActionDetails.length) ? referralActionDetails.length : 0;
        for ( let index = 0; index < this.numberReferralActionsAllowed - referralActionSize; index++ ) {
            referralActionDetails.push( new ReferralActionModel( actionName ) )
        }
    }
}