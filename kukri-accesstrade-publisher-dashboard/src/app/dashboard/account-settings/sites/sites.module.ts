import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RouterModule} from '@angular/router';

import {SitesComponent} from './sites.component';
import {UpdateSiteModule} from './update-site/update-site.module';
import {UpdateSubIdsModule} from './update-sub-ids/update-sub-ids.module';
import {ShowSubIdsModule} from './show-sub-ids/show-sub-ids.module';
import {UpdatePostbackModule} from './update-postback/update-postback.module';
import {ShowPostbackModule} from './show-postback/show-postback.module';

import {SiteService} from '../../../shared/services';
import {PropertyListModule} from './property-list/property-list.module';
import {PropertyDetailsModule} from "./property-details/property-details.module";
import {CreatePropertyModule} from "./create-property/create-property.module";

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        CreatePropertyModule,
        UpdateSiteModule,
        PropertyDetailsModule,
        PropertyListModule,
        UpdateSubIdsModule,
        ShowSubIdsModule,
        UpdatePostbackModule,
        ShowPostbackModule
    ],
    providers: [SiteService],
    declarations: [SitesComponent],
    exports: [SitesComponent]
})

export class SitesModule { }