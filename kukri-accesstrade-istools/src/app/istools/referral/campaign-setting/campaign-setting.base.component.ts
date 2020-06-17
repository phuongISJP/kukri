import { ActivatedRoute } from "@angular/router";
import { isNumeric } from "rxjs/internal/util/isNumeric";
import { OnInit } from "@angular/core";
import { ReferralCampaignSettingModel } from "../../../shared/models/referral/referral-campaign-setting.model";
import {
    ReferralActionModel,
    ReferralActionModule
} from "../../../shared/models/referral/referral-action.model";

export class CampaignSettingBaseComponent implements OnInit {
    errorAlertSwitch: boolean = false;
    successAlertSwitch: boolean = false;
    isDetailsPage: boolean = false;
    selectedCountryCode: string;
    isDeliveryEnabled: boolean;
    isPermittedToEdit: boolean = false;

    campaignId: number;

    errorMessage: string = '';
    successMessage: string = '';

    isLoading: boolean;
    isFailed: boolean = false;
    isCountrySelectionEnabled: boolean;
    campaignIdNotFound: number = 0;
    referralCampaignSetting: ReferralCampaignSettingModel;
    referralActionsClick: ReferralActionModel[] = [];
    referralActionsApprovedConversions: ReferralActionModel[] = [];
    referralActionsApprovedPublisherReward: ReferralActionModel[] = [];

    constructor( protected activatedRoute: ActivatedRoute ) {

    }

    ngOnInit() {
        this.setCampaignId();
        this.setErrorLogMessage( "Error" );
        this.setSuccessMessage( "OK" );
        this.setContents();
    }

    setReferralSetting() {
        let jsonData: string = '{' +
            '    "countryCode" : "ID",' +
            '    "campaignId" : 15,' +
            '    "period" : 360,' +
            '    "refereeActions" : [' +
            '        {   "id" : "id1",' +
            '            "action" : "CLICKS",' +
            '            "start" : 0,' +
            '            "goal" : 1,' +
            '            "referrerResultId" : 101,' +
            '            "refereeResultId" : 201,' +
            '            "isActivated" : false ' +
            '},' +
            '        {' +
            '            "id" : "id2",' +
            '            "action" : "APPROVED_CONVERSIONS",' +
            '            "start" : 0,' +
            '            "goal" : 1,' +
            '            "referrerResultId" : 102,' +
            '            "refereeResultId" : 202,' +
            '            "isActivated" : true' +
            '        },' +
            '        {' +
            '            "id" : "id3",' +
            '            "action" : "APPROVED_PUBLISHER_REWARD",' +
            '            "start" : 0,' +
            '            "goal" : 50,' +
            '            "referrerResultId" : 103,' +
            '            "refereeResultId" : 203,' +
            '            "isActivated" : false' +
            '        },' +
            '        {' +
            '            "id" : "id4",' +
            '            "action" : "APPROVED_PUBLISHER_REWARD",' +
            '            "start" : 150,' +
            '            "goal" : 0,' +
            '            "referrerResultId" : 104,' +
            '            "refereeResultId" : 204,' +
            '            "isActivated" : true' +
            '        },' +
            '        {' +
            '            "id" : "id4",' +
            '            "action" : "CLICKS",' +
            '            "start" : 150,' +
            '            "goal" : 0,' +
            '            "referrerResultId" : 104,' +
            '            "refereeResultId" : 204,' +
            '            "isActivated" : true' +
            '        },' +
            '        {' +
            '            "id" : "id4",' +
            '            "action" : "APPROVED_PUBLISHER_REWARD",' +
            '            "start" : 150,' +
            '            "goal" : 0,' +
            '            "referrerResultId" : 104,' +
            '            "refereeResultId" : 204,' +
            '            "isActivated" : true' +
            '        }' +
            '    ]' +
            '}';
        this.referralCampaignSetting = JSON.parse( jsonData );
        this.referralCampaignSetting.campaignName = 'ACCESSTRADE publisher referral campaign ' + this.selectedCountryCode;
    }

    setContents() {
        this.setReferralSetting();
        this.referralActionsClick = this.getReferralActionBy( ReferralActionModule.CLICKS );
        this.referralActionsApprovedConversions = this.getReferralActionBy( ReferralActionModule.APPROVED_CONVERSIONS );
        this.referralActionsApprovedPublisherReward = this.getReferralActionBy( ReferralActionModule.APPROVED_PUBLISHER_REWARD );
    }

    getReferralActionBy( actionName: string ): ReferralActionModel[] {
        let referralAction: ReferralActionModel[] = [];
        if ( this.referralCampaignSetting.refereeActions.length > 0 ) {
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

    setCampaignId() {
        let campaignIdRaw: string = this.getParameter( 'campaignId' );
        this.campaignId = isNumeric( campaignIdRaw ) && Number( campaignIdRaw ) > 0 ? Number( campaignIdRaw ) : this.campaignIdNotFound;
    }

    getParameter( paramName: string ): string {
        return this.activatedRoute.snapshot.params[paramName];
    }

    setErrorLogMessage( message: string ) {
        this.errorMessage = message;
    }

    setSuccessMessage( message: string ) {
        this.successMessage = message;
    }
}