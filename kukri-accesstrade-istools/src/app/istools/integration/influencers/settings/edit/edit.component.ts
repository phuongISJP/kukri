import { Component } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import {
    CampaignService,
    PermissionService
} from "../../../../../shared/services/";
import { MappingBaseComponent } from "../base-component/mapping-base.component";

@Component( {
    templateUrl: '../base-component/mapping-base.component.html'
} )

export class EditComponent extends MappingBaseComponent {
    buttonName: string = 'Update';

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected permissionService: PermissionService, protected router: Router ) {
        super( route, campaignService, permissionService, router );
    }

    ngOnInit() {
        this.loadCampaignDetails();
        this.loadSettings();
    }
}