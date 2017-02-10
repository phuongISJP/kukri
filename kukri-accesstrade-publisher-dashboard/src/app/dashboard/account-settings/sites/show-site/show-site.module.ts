import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LoaderModule } from '../../../../shared/modules';

import { ShowSiteComponent } from './show-site.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        LoaderModule
    ],
    declarations: [ShowSiteComponent],
    exports: [ShowSiteComponent]
})

export class ShowSiteModule { }