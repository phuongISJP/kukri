import { Component } from "@angular/core";
import { Response } from "@angular/http";
import { ActivatedRoute, Router } from "@angular/router";
import {
    CampaignService,
    CreativeService,
    PermissionService,
    ProductFeedSynchronizationService
} from "../../../../../shared/services/";
import { SettingBaseComponent } from "../base-component/setting-base.component";
@Component( {
    templateUrl: 'detail.component.html'
} )
export class DetailComponent extends SettingBaseComponent{

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected creativeService : CreativeService, protected permissionService: PermissionService, protected router: Router, protected productFeedSynchronizationService: ProductFeedSynchronizationService ) {
        super( route, campaignService, creativeService , permissionService, router, productFeedSynchronizationService );
    }

    ngOnInit() {
        this.loadCampaignParameter();
        this.loadSettings( this.campaignId );
        this.loadCampaignProductFeedCrativeId( this.campaignId );
    }
}