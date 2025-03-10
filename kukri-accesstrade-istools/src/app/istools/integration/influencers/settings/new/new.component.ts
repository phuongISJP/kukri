import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SettingBaseComponent } from '../base-component';
import {
    CampaignService,
    ExternalFileReaderService,
    PermissionService,
    ProductFeedSynchronizationService
} from '../../../../../shared';
import { SanitizeHtmlPipe } from 'src/app/shared';

@Component( {
    templateUrl: '../base-component/setting-base.component.html'
} )

export class NewComponent extends SettingBaseComponent implements OnInit{
    buttonName = 'Create';
    isNew = true;

    constructor(
        protected route: ActivatedRoute, protected campaignService: CampaignService,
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
