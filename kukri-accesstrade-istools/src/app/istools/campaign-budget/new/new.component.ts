import { Component } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import {
    CampaignService,
    DateRangePickerService,
    MomentService,
    PermissionService
} from "../../../shared/services/";
import { BaseComponent } from "../base-component/base-component";

@Component( {
    templateUrl: '../base-component/base-component.html',
} )
export class NewComponent extends BaseComponent {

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
        this.isNew = true;
        this.isEdit = false;
        this.buttonName = 'Register';
        super.ngOnInit();
    }
}
