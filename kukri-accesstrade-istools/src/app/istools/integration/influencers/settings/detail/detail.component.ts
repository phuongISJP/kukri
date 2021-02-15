import { Component } from "@angular/core";
import { Response } from "@angular/http";
import { ActivatedRoute, Router } from "@angular/router";
import {
    CampaignService,
    PermissionService
} from "../../../../../shared/services/";
import { SettingBaseComponent } from "../base-component/setting-base.component";
@Component( {
    templateUrl: 'detail.component.html'
} )
export class DetailComponent extends SettingBaseComponent{

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected permissionService: PermissionService, protected router: Router) {
        super( route, campaignService, permissionService, router );
    }

    ngOnInit() {
        this.loadCampaignParameter();
        this.loadCampaignDetails( this.campaignId );
        this.loadSettings( this.campaignId );
    }
}