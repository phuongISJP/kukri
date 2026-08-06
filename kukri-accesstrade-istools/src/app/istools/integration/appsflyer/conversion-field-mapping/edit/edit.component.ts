import { Component } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import {
    AlertService,
    CampaignService,
    FieldMappingService,
    PermissionService
} from "../../../../../shared/services/";
import { MappingBaseComponent } from "../base-component/mapping-base.component";

@Component( {
    templateUrl: '../base-component/mapping-base.component.html'
} )

export class EditComponent extends MappingBaseComponent {
    buttonName: string = 'Update';

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected fieldMappingService: FieldMappingService, protected permissionService: PermissionService, protected router: Router, protected alertService: AlertService ) {
        super( route, campaignService, fieldMappingService, permissionService, router, alertService );
    }

    ngOnInit() {
        this.loadCampaignDetails();
    }
}