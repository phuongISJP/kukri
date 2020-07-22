import { ActivatedRoute, Router } from "@angular/router";
import { HttpErrorResponse } from "@angular/common/http";
import { OnInit } from "@angular/core";
import {
    ReferralActionModel,
    ReferralActionModule,
    ReferralCampaignSettingModel
} from "../../../shared/models";
import {
    CampaignService,
    CountryService,
    PermissionService
} from "../../../shared/services/common";
import { newLineHtml, Permissions } from "../../../shared/constants";
import { Item } from "../../../shared/models/common/item.model";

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
    campaignResultIds: Item[] = [];

    numberReferralActionsAllowed: number = 10;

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
                    console.log(resultIds);
                    //this.campaignResultIds = resultIds;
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

    increaseActionsElements(): void {
        this.increaseActionElementsToMax( this.referralActionsClick );
        this.increaseActionElementsToMax( this.referralActionsApprovedConversions );
        this.increaseActionElementsToMax( this.referralActionsApprovedPublisherReward );
    }

    increaseActionElementsToMax( referralActionDetails: ReferralActionModel[] ): void {
        const actionName: string = referralActionDetails[0].action;
        let referralActionSize: number = (referralActionDetails && referralActionDetails.length) ? referralActionDetails.length : 0;
        for ( let index = 0; index < this.numberReferralActionsAllowed - referralActionSize; index++ ) {
            referralActionDetails.push( new ReferralActionModel( actionName ) )
        }
    }

    redirectToDetailPage(): void {
        this.router.navigate( ['../detail'], { relativeTo: this.route } )
    }
}