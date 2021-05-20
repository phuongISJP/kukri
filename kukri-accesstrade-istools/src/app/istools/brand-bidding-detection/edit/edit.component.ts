import { Component } from '@angular/core';
import { BaseComponent } from "../base-component/base-component";
import { ActivatedRoute, Router } from "@angular/router";
import { CampaignService, PermissionService } from "../../../shared/services/";

@Component( {
    selector: 'app-edit',
    templateUrl: '../base-component/base-component.html',
    styleUrls: ['../base-component/base-style.css']
} )
export class EditComponent extends BaseComponent {
    buttonName: string = 'Update';
    isNew: boolean = false;

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected permissionService: PermissionService, protected router: Router ) {
        super( route, campaignService, permissionService, router );
    }

    ngOnInit() {
        this.loadCampaignDetails();
    }

    submitBrandBiddingKeywords() {
        super.submitBrandBiddingKeywords();
    }
}