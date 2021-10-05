import { Component } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { statusValues } from "../../../../../shared/constants";
import { SettingsDetails } from "../../../../../shared/models/";
import {
    CampaignService,
    PermissionService,
    ProductFeedSynchronizationService
} from "../../../../../shared/services/";
import { SettingBaseComponent } from "../base-component/setting-base.component";

@Component( {
    templateUrl: '../base-component/setting-base.component.html'
} )

export class EditComponent extends SettingBaseComponent {
    buttonName: string = 'Update';

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected permissionService: PermissionService, protected router: Router, protected productFeedSynchronizationService: ProductFeedSynchronizationService ) {
        super( route, campaignService, permissionService, router, productFeedSynchronizationService );
    }

    ngOnInit() {
        this.loadCampaignParameter();
        this.loadSettings( this.campaignId );
    }
}