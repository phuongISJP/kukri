import { Component, OnInit } from '@angular/core';
import { CampaignSettingBaseComponent } from "../campaign-setting.base.component";
import { ActivatedRoute } from "@angular/router";

@Component( {
    selector: 'app-edit',
    templateUrl: './edit.component.html'
} )
export class EditComponent extends CampaignSettingBaseComponent implements OnInit {

    constructor( protected activatedRoute: ActivatedRoute ) {
        super( activatedRoute );
    }

    submitFieldMapping(){
        console.log(this.referralActionsClick);
        console.log(this.referralActionsApprovedConversions);
        console.log(this.referralActionsApprovedPublisherReward);
    }
}
