import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LoaderModule } from '../../../../../shared/modules';
import { ClipModule } from 'ng2-clip';
import { FormsModule } from '@angular/forms';

import { ShowProductFeedComponent } from './show-product-feed.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        LoaderModule,
        ClipModule,
        FormsModule
    ],
    declarations: [ShowProductFeedComponent],
    exports: [ShowProductFeedComponent]
})

export class ShowProductFeedModule { }