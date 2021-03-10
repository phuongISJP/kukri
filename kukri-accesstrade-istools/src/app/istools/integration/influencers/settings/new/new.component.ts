import { Component } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { SettingBaseComponent } from "../base-component/setting-base.component";
import { statusValues } from "../../../../../shared/constants";
import { SettingsDetails } from "../../../../../shared/models/";
import {
    CampaignService,
    CreativeService,
    PermissionService,
    ProductFeedSynchronizationService
} from "../../../../../shared/services/";
@Component( {
    templateUrl: '../base-component/setting-base.component.html'
} )

export class NewComponent extends SettingBaseComponent {
    buttonName: string = 'Create';
    isNew: boolean = true;

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected creativeService : CreativeService, protected permissionService: PermissionService, protected router: Router, protected productFeedSynchronizationService: ProductFeedSynchronizationService ) {
        super( route, campaignService, creativeService, permissionService, router, productFeedSynchronizationService );
    }

    ngOnInit() {
        this.loadCampaignParameter();
        this.loadSettings( this.campaignId );
    }
}