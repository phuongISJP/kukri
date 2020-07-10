import { Component, OnInit } from '@angular/core';
import { CampaignSettingBaseComponent } from "../campaign-setting.base.component";
import { ActivatedRoute } from "@angular/router";
import {
    ReferralActionModel,
    ReferralActionModule
} from "../../../../shared/models/referral/referral-action.model";

@Component( {
    selector: 'app-edit',
    templateUrl: './edit.component.html'
} )
export class EditComponent extends CampaignSettingBaseComponent implements OnInit {

    numberReferralActionsAllowed: number = 10;

    constructor( protected activatedRoute: ActivatedRoute ) {
        super( activatedRoute );
    }

    ngOnInit() {
        super.ngOnInit();
        this.increaseActionElementsToMax( this.referralActionsClick, ReferralActionModule.CLICKS );
        this.increaseActionElementsToMax( this.referralActionsApprovedConversions, ReferralActionModule.APPROVED_CONVERSIONS );
        this.increaseActionElementsToMax( this.referralActionsApprovedPublisherReward, ReferralActionModule.APPROVED_PUBLISHER_REWARD );
    }

    submitFieldMapping() {
        console.log( this.referralActionsClick );
        console.log( this.referralActionsApprovedConversions );
        console.log( this.referralActionsApprovedPublisherReward );
        console.log( this.referralCampaignSetting );
    }

    increaseActionElementsToMax( referralActionDetails: ReferralActionModel[], actionName: string ) {

        let referralActionSize: number = (referralActionDetails && referralActionDetails.length) ? referralActionDetails.length : 0;
        for ( let index = 0; index < this.numberReferralActionsAllowed - referralActionSize; index++ ) {
            referralActionDetails.push( new ReferralActionModel( actionName ) )
        }
    }
}
