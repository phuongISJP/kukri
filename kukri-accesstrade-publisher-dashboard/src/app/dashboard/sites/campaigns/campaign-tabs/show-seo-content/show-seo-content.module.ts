import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LoaderModule } from '../../../../../shared/modules';

import { ShowSeoContentComponent } from './show-seo-content.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        LoaderModule
    ],
    declarations: [ShowSeoContentComponent],
    exports: [ShowSeoContentComponent]
})

export class ShowSeoContentModule { }