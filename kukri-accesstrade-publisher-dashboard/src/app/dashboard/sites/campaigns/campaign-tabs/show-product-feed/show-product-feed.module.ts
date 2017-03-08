import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LoaderModule } from '../../../../../shared/modules';

import { ShowProductFeedComponent } from './show-product-feed.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        LoaderModule
    ],
    declarations: [ShowProductFeedComponent],
    exports: [ShowProductFeedComponent]
})

export class ShowProductFeedModule { }