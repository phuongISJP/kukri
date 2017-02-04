import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { ListWebsiteComponent } from './list-website.component';
import { LoaderModule } from '../../../../shared/modules';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        LoaderModule
    ],
    declarations: [ListWebsiteComponent],
    exports: [ListWebsiteComponent]
})

export class ListWebsiteModule { }