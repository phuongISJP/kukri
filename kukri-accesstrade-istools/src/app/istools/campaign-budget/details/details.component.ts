import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
    CampaignService,
    DateRangePickerService,
    MomentService,
    PermissionService
} from '../../../shared';
import { BaseComponent } from '../base-component';

@Component( {
    templateUrl: './details.component.html',
} )
export class DetailsComponent extends BaseComponent implements OnInit {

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
        this.isEdit = false;
        super.ngOnInit();
    }

    protected readonly Number = Number;
}
