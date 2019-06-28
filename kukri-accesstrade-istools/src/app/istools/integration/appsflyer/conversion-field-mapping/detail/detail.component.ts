import { Component } from "@angular/core";
import { Response } from "@angular/http";
import { ActivatedRoute, Router } from "@angular/router";
import {
    CampaignService,
    FieldMappingService,
    PermissionService
} from "../../../../../shared/services/";
import { MappingBaseComponent } from "../base-component/mapping-base.component";

@Component( {
    templateUrl: 'detail.component.html'
} )
export class DetailComponent extends MappingBaseComponent {

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected fieldMappingService: FieldMappingService, protected permissionService: PermissionService, protected router: Router) {
        super( route, campaignService, fieldMappingService, permissionService, router );
    }


    ngOnInit() {
        this.loadCampaignDetails();
    }

    protected handleError( error: Response, errorMessage: string = "" ): void {
        super.handleError(error, errorMessage);
        this.fieldMappingItems = null;
        this.doesCampaignExist = false;
    }
}