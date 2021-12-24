import { Component, ComponentFactoryResolver } from '@angular/core';
import { ActivatedRoute } from "@angular/router";
import {
    CampaignService,
    CountryService,
    PermissionService
} from "../../../shared/services/";
import { BaseComponent } from "../base-component/base-component";

@Component( {
    templateUrl: '../base-component/base-component.html',
    styleUrls: [ './edit-style.css' ]
} )
export class EditComponent extends BaseComponent {

    constructor(
            protected route: ActivatedRoute,
            protected componentFactoryResolver: ComponentFactoryResolver,
            protected campaignService: CampaignService,
            protected countryService: CountryService,
            protected permissionService: PermissionService ) {
        super( route, componentFactoryResolver, campaignService, countryService, permissionService );
    }

    ngOnInit() {
        this.tabContent = 'edit';
        super.ngOnInit();
    }
}