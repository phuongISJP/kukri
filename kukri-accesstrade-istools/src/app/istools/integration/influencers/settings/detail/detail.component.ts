import { Component } from "@angular/core";
import { Response } from "@angular/http";
import { ActivatedRoute, Router } from "@angular/router";
import {
    CampaignService,
    PermissionService
} from "../../../../../shared/services/";
import { MappingBaseComponent } from "../base-component/mapping-base.component";
@Component( {
    templateUrl: 'detail.component.html'
} )
export class DetailComponent extends MappingBaseComponent{

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected permissionService: PermissionService, protected router: Router) {
        super( route, campaignService, permissionService, router );
    }

    ngOnInit() {
        this.loadCampaignDetails();
        this.loadSettings();
    }
}