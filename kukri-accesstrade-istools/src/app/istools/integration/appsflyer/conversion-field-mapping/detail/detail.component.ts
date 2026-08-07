import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
    AlertService,
    CampaignService,
    FieldMappingService,
    PermissionService
} from '../../../../../shared';
import { MappingBaseComponent } from '../base-component';

@Component( {
    templateUrl: 'detail.component.html'
} )
export class DetailComponent extends MappingBaseComponent implements OnInit {

    constructor(
        protected route: ActivatedRoute,
        protected campaignService: CampaignService,
        protected fieldMappingService: FieldMappingService,
        protected permissionService: PermissionService,
        protected router: Router,
        protected alertService: AlertService ) {
        super( route, campaignService, fieldMappingService, permissionService, router, alertService );
    }

    ngOnInit() {
        this.loadCampaignDetails();
    }

    handleError( error: Response, errorMessage: string = '' ): void {
        super.handleError( error, errorMessage );
        this.fieldMappingItems = null;
        this.doesCampaignExist = false;
    }
}
