import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { WebsitesComponent } from './websites.component';
import { CreateWebsiteModule } from './create-website/create-website.module';
import { UpdateWebsiteModule } from './update-website/update-website.module';
import { ShowWebsiteModule } from './show-website/show-website.module';
import { ListWebsiteModule } from './list-website/list-website.module';
import { UpdateSubIdsModule } from './update-sub-ids/update-sub-ids.module';
import { ShowSubIdsModule } from './show-sub-ids/show-sub-ids.module';
import { UpdatePostbackModule } from './update-postback/update-postback.module';
import { ShowPostbackModule } from './show-postback/show-postback.module';

import { WebsiteService } from '../../../shared/services';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        CreateWebsiteModule,
        UpdateWebsiteModule,
        ShowWebsiteModule,
        ListWebsiteModule,
        UpdateSubIdsModule,
        ShowSubIdsModule,
        UpdatePostbackModule,
        ShowPostbackModule
    ],
    providers: [WebsiteService],
    declarations: [WebsitesComponent],
    exports: [WebsitesComponent]
})

export class WebsitesModule { }