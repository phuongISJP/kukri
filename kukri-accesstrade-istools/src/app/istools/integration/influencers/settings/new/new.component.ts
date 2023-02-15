import { Component } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { SettingBaseComponent } from "../base-component/setting-base.component";
import { statusValues } from "../../../../../shared/constants";
import { SettingsDetails } from "../../../../../shared/models/";
import {
    CampaignService,
    CreativeService,
    ExternalFileReaderService,
    PermissionService,
    ProductFeedSynchronizationService
} from "../../../../../shared/services/";
import { SanitizeHtmlPipe } from "src/app/shared";
@Component( {
    templateUrl: '../base-component/setting-base.component.html'
} )

export class NewComponent extends SettingBaseComponent {
    buttonName: string = 'Create';
    isNew: boolean = true;

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService,
        protected permissionService: PermissionService, protected router: Router,
        protected productFeedSynchronizationService: ProductFeedSynchronizationService,
        protected sanitizeHtmlPipe: SanitizeHtmlPipe, protected externalFileReaderService: ExternalFileReaderService ) {
        super( route, campaignService, permissionService, router, productFeedSynchronizationService, sanitizeHtmlPipe, externalFileReaderService );
    }

    ngOnInit() {
        this.loadCampaignParameter();
        this.loadSettings( this.campaignId );
    }
}