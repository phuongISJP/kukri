import { NgModule } from '@angular/core';
import { BaseModule  } from '../../../../../shared/modules';
import { ClipModule } from 'ng2-clip';
import { FormsModule } from '@angular/forms';

import { ShowProductFeedComponent } from './show-product-feed.component';

@NgModule( {
    imports: [
        BaseModule ,
        ClipModule,
        FormsModule
    ],
    declarations: [ShowProductFeedComponent],
    exports: [ShowProductFeedComponent]
})

export class ShowProductFeedModule { }