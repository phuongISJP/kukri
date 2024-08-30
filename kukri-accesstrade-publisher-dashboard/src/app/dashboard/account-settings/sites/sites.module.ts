import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RouterModule} from '@angular/router';

import {SitesComponent} from './sites.component';
import {UpdateSiteModule} from './update-site/update-site.module';
import {ShowSubIdsModule} from './show-sub-ids/show-sub-ids.module';
import {UpdatePostbackDialogModule} from './update-postback-dialog/update-postback-dialog.module';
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
        ShowSubIdsModule,
        UpdatePostbackDialogModule,
        ShowPostbackModule
    ],
    providers: [SiteService],
    declarations: [SitesComponent],
    exports: [SitesComponent]
})

export class SitesModule { }
