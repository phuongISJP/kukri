import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { ListSiteComponent } from './list-sites.component';
import { LoaderModule } from '../../../../shared/modules';
import { SiteStatusIconClassPipe } from '../../../../shared/pipes';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        LoaderModule
    ],
    declarations: [ListSiteComponent, SiteStatusIconClassPipe],
    exports: [ListSiteComponent]
})

export class ListSiteModule { }