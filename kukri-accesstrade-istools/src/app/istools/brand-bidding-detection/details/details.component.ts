import { Component } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { CampaignService, PermissionService } from "../../../shared/services/";
import { BaseComponent } from "../base-component/base-component";

@Component( {
    selector: 'app-details',
    templateUrl: './details.component.html',
    styleUrls: ['../base-component/base-style.css']
} )
export class DetailsComponent extends BaseComponent {

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected permissionService: PermissionService, protected router: Router ) {
        super( route, campaignService, permissionService, router );
        this.isDetailPage = true;
    }

    ngOnInit() {
        super.ngOnInit();
    }
}
