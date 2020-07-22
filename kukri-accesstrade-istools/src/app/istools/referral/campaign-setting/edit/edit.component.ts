import { Component, OnInit } from '@angular/core';
import { CampaignSettingBaseComponent } from "../campaign-setting.base.component";
import { ActivatedRoute, Router } from "@angular/router";
import {
    CampaignService,
    CountryService,
    PermissionService
} from "../../../../shared/services/";

@Component( {
    selector: 'app-edit',
    templateUrl: './edit.component.html'
} )
export class EditComponent extends CampaignSettingBaseComponent implements OnInit {

    constructor( protected countryService: CountryService,
                 protected campaignService: CampaignService,
                 protected permissionService: PermissionService,
                 protected router: Router,
                 protected route: ActivatedRoute ) {
        super(countryService, campaignService, permissionService, router, route);
    }

    ngOnInit() {
        super.ngOnInit();
    }

    submitFieldMapping() {
        console.log( this.referralActionsClick );
        console.log( this.referralActionsApprovedConversions );
        console.log( this.referralActionsApprovedPublisherReward );
        console.log( this.referralCampaignSetting );
    }

    onResultIdChanged(even) {
        console.log( "changed", even );
    }
}
