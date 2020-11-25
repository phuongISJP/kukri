import { Component } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { CampaignService, PermissionService } from "../../../../../shared/services/";
import { MappingBaseComponent } from "../base-component/mapping-base.component";
import { SettingsDetails } from "../../../../../shared/models/";
@Component( {
    templateUrl: '../base-component/mapping-base.component.html'
} )

export class NewComponent extends MappingBaseComponent {
    buttonName: string = 'Create';
    isNew: boolean = true;

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected permissionService: PermissionService, protected router: Router ) {
        super( route, campaignService, permissionService, router );
    }

    ngOnInit() {
        this.loadCampaignDetails();
        this.settingDetails = new SettingsDetails('0','');
    }
}