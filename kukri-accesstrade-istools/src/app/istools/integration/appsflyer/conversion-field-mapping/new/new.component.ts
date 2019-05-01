import { Component } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import {
    CampaignService,
    FieldMappingService,
    PermissionService
} from "../../../../../shared/services/";
import { MappingBaseComponent } from "../base-component/mapping-base.component";

@Component( {
    templateUrl: '../base-component/mapping-base.component.html'
} )

export class NewComponent extends MappingBaseComponent {
    private buttonName: string = 'Create';
    protected isNew: boolean = true;

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected fieldMappingService: FieldMappingService, protected permissionService: PermissionService) {
        super( route, campaignService, fieldMappingService, permissionService );
    }

    ngOnInit() {
        this.setCampaignDetails();
    }

    submitMappingField() {
        console.log( this.fieldMappingItems );
    }
}