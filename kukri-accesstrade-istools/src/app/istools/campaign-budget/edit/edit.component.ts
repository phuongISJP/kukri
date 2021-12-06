import { Component } from '@angular/core';
import { BaseComponent } from "../base-component/base-component";
import { ActivatedRoute, Router } from "@angular/router";
import {
    CampaignService, 
    DateRangePickerService,
    MomentService,
    PermissionService
} from "../../../shared/services/";

@Component( {
    templateUrl: '../base-component/base-component.html',
} )
export class EditComponent extends BaseComponent {

    constructor(
            protected route: ActivatedRoute,
            protected campaignService: CampaignService,
            protected dateRangePickerService: DateRangePickerService,
            protected momentService: MomentService,
            protected permissionService: PermissionService,
            protected router: Router ) {
        super( route, campaignService, dateRangePickerService, momentService, permissionService, router );
    }

    ngOnInit() {
        this.isNew = false;
        this.isEdit = true;
        this.buttonName = 'Update';
        super.ngOnInit();
    }
}