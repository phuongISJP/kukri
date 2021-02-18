import { Component } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { CampaignService, PermissionService } from "../../../../../shared/services/";
import { SettingBaseComponent } from "../base-component/setting-base.component";
import { statusValues } from "../../../../../shared/constants";
import { SettingsDetails } from "../../../../../shared/models/";
@Component( {
    templateUrl: '../base-component/setting-base.component.html'
} )

export class NewComponent extends SettingBaseComponent {
    buttonName: string = 'Create';
    isNew: boolean = true;

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected permissionService: PermissionService, protected router: Router ) {
        super( route, campaignService, permissionService, router );
    }

    ngOnInit() {
        this.loadCampaignParameter();
        this.loadCampaignDetails( this.campaignId );
        this.settingDetails = new SettingsDetails( statusValues.disable, '');
    }
}