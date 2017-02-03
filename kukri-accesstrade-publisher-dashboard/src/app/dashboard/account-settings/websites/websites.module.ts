import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { WebsitesComponent } from './websites.component';
import { CreateWebsiteModule } from './create-website/create-website.module';
import { UpdateWebsiteModule } from './update-website/update-website.module';
import { ShowWebsiteModule } from './show-website/show-website.module';
import { ListWebsiteModule } from './list-website/list-website.module';
import { UpdateSubIdModule } from './update-sub-id/update-sub-id.module';
import { ShowSubIdModule } from './show-sub-id/show-sub-id.module';
import { UpdatePostBackModule } from './update-post-back/update-post-back.module';
import { ShowPostBackModule } from './show-post-back/show-post-back.module';

import { WebsiteService } from '../../../shared/services';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        CreateWebsiteModule,
        UpdateWebsiteModule,
        ShowWebsiteModule,
        ListWebsiteModule,
        UpdateSubIdModule,
        ShowSubIdModule,
        UpdatePostBackModule,
        ShowPostBackModule
    ],
    providers: [WebsiteService],
    declarations: [WebsitesComponent],
    exports: [WebsitesComponent]
})

export class WebsitesModule { }