import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { SitesComponent } from './sites.component';
import { CreateSiteModule } from './create-site/create-site.module';
import { UpdateSiteModule } from './update-site/update-site.module';
import { ShowSiteModule } from './show-site/show-site.module';
import { ListSiteModule } from './list-sites/list-sites.module';
import { UpdateSubIdsModule } from './update-sub-ids/update-sub-ids.module';
import { ShowSubIdsModule } from './show-sub-ids/show-sub-ids.module';
import { UpdatePostbackModule } from './update-postback/update-postback.module';
import { ShowPostbackModule } from './show-postback/show-postback.module';

import { SiteService } from '../../../shared/services';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        CreateSiteModule,
        UpdateSiteModule,
        ShowSiteModule,
        ListSiteModule,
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