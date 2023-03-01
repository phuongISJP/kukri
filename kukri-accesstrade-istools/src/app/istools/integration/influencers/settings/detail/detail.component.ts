import { Component } from "@angular/core";
import { Response } from "@angular/http";
import { ActivatedRoute, Router } from "@angular/router";
import { SanitizeHtmlPipe } from "src/app/shared";
import {
    CampaignService,
    ExternalFileReaderService,
    PermissionService,
    ProductFeedSynchronizationService
} from "../../../../../shared/services/";
import { SettingBaseComponent } from "../base-component/setting-base.component";
@Component( {
    templateUrl: 'detail.component.html'
} )
export class DetailComponent extends SettingBaseComponent{

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected permissionService: PermissionService,
        protected router: Router, protected productFeedSynchronizationService: ProductFeedSynchronizationService,
        protected sanitizeHtmlPipe: SanitizeHtmlPipe, protected externalFileReaderService: ExternalFileReaderService ) {
        super( route, campaignService, permissionService, router, productFeedSynchronizationService, sanitizeHtmlPipe, externalFileReaderService );
    }

    ngOnInit() {
        this.loadCampaignParameter();
        this.loadSettings( this.campaignId );
    }
}