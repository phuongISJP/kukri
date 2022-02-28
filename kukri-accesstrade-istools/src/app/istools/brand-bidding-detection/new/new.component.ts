import { Component } from '@angular/core';
import { BaseComponent } from "../base-component/base-component";
import { ActivatedRoute, Router } from "@angular/router";
import {
    CampaignService,
    PermissionService,
    WorldCityDetailsService
} from "../../../shared/services/";

@Component( {
    selector: 'app-new',
    templateUrl: '../base-component/base-component.html',
    styleUrls: ['../base-component/base-style.css']
} )
export class NewComponent extends BaseComponent {
    buttonName: string = 'Create';

    constructor(
            protected route: ActivatedRoute,
            protected campaignService: CampaignService,
            protected permissionService: PermissionService,
            protected worldCityDetailsService: WorldCityDetailsService,
            protected router: Router ) {
        super( route, campaignService, permissionService, worldCityDetailsService, router );
        this.isNew = true;
    }

    ngOnInit() {
        super.ngOnInit();
    }
}
