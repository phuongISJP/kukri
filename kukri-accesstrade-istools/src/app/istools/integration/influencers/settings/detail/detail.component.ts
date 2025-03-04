import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SanitizeHtmlPipe } from 'src/app/shared';
import {
    CampaignService,
    ExternalFileReaderService,
    PermissionService,
    ProductFeedSynchronizationService
} from '../../../../../shared';
import { SettingBaseComponent } from '../base-component';
@Component( {
    templateUrl: 'detail.component.html'
} )
export class DetailComponent extends SettingBaseComponent implements OnInit {
    productfeedCreativeId: number;

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected permissionService: PermissionService,
                 protected router: Router, protected productFeedSynchronizationService: ProductFeedSynchronizationService,
                 protected sanitizeHtmlPipe: SanitizeHtmlPipe, protected externalFileReaderService: ExternalFileReaderService ) {
        super( route, campaignService, permissionService, router, productFeedSynchronizationService, sanitizeHtmlPipe, externalFileReaderService );
    }

    ngOnInit() {
        this.loadCampaignParameter();
        this.loadSettings( this.campaignId );
    }

    protected readonly Number = Number;
}
