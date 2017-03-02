import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { ListSiteComponent } from './list-sites.component';
import { LoaderModule, PipesModule } from '../../../../shared/modules';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        LoaderModule,
        PipesModule
    ],
    declarations: [ListSiteComponent],
    exports: [ListSiteComponent]
})

export class ListSiteModule { }