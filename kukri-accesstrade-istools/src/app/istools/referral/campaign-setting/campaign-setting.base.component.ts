import { ActivatedRoute, Router } from "@angular/router";
import { HttpErrorResponse } from "@angular/common/http";
import { OnInit } from "@angular/core";
import {
    CampaignResultDetailModel,
    ReferralActionElementName,
    ReferralActionModel,
    ReferralActionModule,
    ReferralCampaignSettingModel,
    RewardTypeModule
} from "../../../shared/models";
import {
    CampaignService,
    CountryService,
    PermissionService
} from "../../../shared/services/common";
import { newLineHtml, Permissions } from "../../../shared/constants";

export class CampaignSettingBaseComponent implements OnInit {

    prefixErrorMessage: string = 'Failed to show the referral campaign settings. Please try again.';
    errorAlertSwitch: boolean = false;
    successAlertSwitch: boolean = false;
    isDetailPage: boolean = false;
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

    campaignResultDetails: CampaignResultDetailModel[] = [];
    availableCampaignResultForReferrer: CampaignResultDetailModel[] = [];

    availableCampaignResultForRefereeForClick: CampaignResultDetailModel[] = [];
    availableCampaignResultForRefereeForApprovedConversion: CampaignResultDetailModel[] = [];
    availableCampaignResultForRefereeForApprovedPublisherReward: CampaignResultDetailModel[] = [];

    referralActionElementName = ReferralActionElementName;

    numberReferralActionsAllowed: number = 10;
    maxId: number = new Date().getTime();

    constructor( protected countryService: CountryService,
                 protected campaignService: CampaignService,
                 protected permissionService: PermissionService,
                 protected router: Router,
                 protected route: ActivatedRoute ) {
    }

    ngOnInit() {
        this.permissionService.hasPermission( Permissions.campaignReferralSettingEdit ).subscribe(
            hasPermission => {
                this.isPermittedToEdit = hasPermission;
                if ( this.isPermittedToEdit || this.isDetailPage ) {
                    this.setReferralSetting();
                } else {
                    this.redirectToDetailPage();
                }
            },
            ( error: HttpErrorResponse ) => {
                this.setErrorLogMessage( this.prefixErrorMessage + newLineHtml + newLineHtml + JSON.stringify( error.error ) )
            }
        );
    }

    setReferralSetting(): void {
        if ( !this.selectedCountryCode ) {
            this.countryService.getStaffCountryCode()
                .subscribe(
                    countryCode => {
                        this.selectedCountryCode = countryCode;
                        this.setCampaignReferralSetting();
                    }
                );
        } else {
            this.setCampaignReferralSetting();
        }
    }

    setCampaignResultIds() {
        this.campaignService.getResultIds( this.referralCampaignSetting.campaignId )
            .subscribe(
                resultIds => {
                    this.campaignResultDetails = resultIds;
                    this.setNameAsIdForCampaignDetails();
                    this.setRefereeAvailableCampaignResult();
                },
                ( error: HttpErrorResponse ) => {
                    this.setErrorLogMessage( "Failed to get result Ids" + newLineHtml + newLineHtml + JSON.stringify( error.error ) )
                }
            );
    }

    extractRefereeActions(): void {
        this.referralActionsClick = this.getReferralActionBy( ReferralActionModule.CLICKS );
        this.referralActionsApprovedConversions = this.getReferralActionBy( ReferralActionModule.APPROVED_CONVERSIONS );
        this.referralActionsApprovedPublisherReward = this.getReferralActionBy( ReferralActionModule.APPROVED_PUBLISHER_REWARD );
        if ( !this.isDetailPage ) {
            this.increaseActionsElements();
            this.setCampaignResultIds();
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

    setCampaignReferralSetting(): void {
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
                ( error: HttpErrorResponse ) => {
                    this.referralCampaignSetting = null;
                    this.setErrorLogMessage( this.prefixErrorMessage + newLineHtml + newLineHtml + JSON.stringify( error.error ) );
                    this.isLoading = false;
                }
            );
    }

    setCampaignName( campaignId: number ): void {
        this.campaignService.getCampaignName( campaignId )
            .subscribe( campaignName => {
                    this.campaignName = campaignName;
                },
                ( error: HttpErrorResponse ) => {
                    this.setErrorLogMessage( 'Campaign Name not found' + newLineHtml + newLineHtml + JSON.stringify( error.error ) )
                }
            );
    }

    setErrorLogMessage( message: string ): void {
        this.alertSwitch = !this.alertSwitch;
        this.errorMessage = message;
        this.successMessage = '';
    }

    setSuccessMessage( message: string ): void {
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
        let id: number = this.maxId;
        let referralActionSize: number = (referralActionDetails && referralActionDetails.length) ? referralActionDetails.length : 0;
        for ( let index = 0; index < this.numberReferralActionsAllowed - referralActionSize; index++ ) {
            let referralActionModel: ReferralActionModel = new ReferralActionModel( actionName );
            referralActionModel.id = "" + id++;
            referralActionDetails.push( referralActionModel );
        }
        this.maxId = id;
    }

    getAllSplittedRefereeActions() {
        return this.referralActionsClick
            .concat( this.referralActionsApprovedConversions )
            .concat( this.referralActionsApprovedPublisherReward );
    }

    redirectToDetailPage(): void {
        this.router.navigate( ['../detail'], { relativeTo: this.route } )
    }

    setRefereeAvailableCampaignResult() {
        this.availableCampaignResultForReferrer = this.campaignResultDetails;
        this.availableCampaignResultForRefereeForApprovedPublisherReward = this.getCampaignResultDetailsExceptRewardType( this.campaignResultDetails, RewardTypeModule.CPC );
        this.availableCampaignResultForRefereeForClick = this.getCampaignResultDetailsExceptRewardType( this.availableCampaignResultForRefereeForApprovedPublisherReward, RewardTypeModule.CPA_FIXED );
        this.availableCampaignResultForRefereeForApprovedConversion = this.availableCampaignResultForRefereeForClick;
    }

    getCampaignResultDetailsExceptRewardType( campaignResultDetails: CampaignResultDetailModel[], targetRewardType: string ) {
        let resultDetails: CampaignResultDetailModel[] = [];
        campaignResultDetails.forEach( ( resultDetail: CampaignResultDetailModel ) => {
            if ( resultDetail.rewardType != targetRewardType ) {
                resultDetails.push( resultDetail );
            }
        } );
        return resultDetails;
    }

    setNameAsIdForCampaignDetails() {
        this.campaignResultDetails.map( ( resultDetail: CampaignResultDetailModel ) => {
            resultDetail.name = resultDetail.id.toString();
        } );
    }
}