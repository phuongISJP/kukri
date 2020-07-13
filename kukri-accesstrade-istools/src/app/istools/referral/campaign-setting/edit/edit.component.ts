import { Component, OnInit } from '@angular/core';
import { CampaignSettingBaseComponent } from "../campaign-setting.base.component";
import { ActivatedRoute } from "@angular/router";
import {
    ReferralActionModel,
    ReferralActionModule
} from "../../../../shared/models/referral/referral-action.model";
import { CampaignService, CountryService } from "../../../../shared/services/common";

@Component( {
    selector: 'app-edit',
    templateUrl: './edit.component.html'
} )
export class EditComponent extends CampaignSettingBaseComponent implements OnInit {

    isEditPage: boolean = true;

    constructor( protected activatedRoute: ActivatedRoute, protected countryService: CountryService, protected  campaignService: CampaignService ) {
        super( activatedRoute, countryService, campaignService );
    }

    ngOnInit() {
        if ( this.selectedCountryCode ) {
            this.setCampaignReferralSetting();
        } else {
            super.ngOnInit();
        }
    }

    submitFieldMapping() {
        console.log( this.referralActionsClick );
        console.log( this.referralActionsApprovedConversions );
        console.log( this.referralActionsApprovedPublisherReward );
        console.log( this.referralCampaignSetting );
    }
}
