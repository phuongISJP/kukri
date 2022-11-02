import { NgModule } from '@angular/core';
import { ClipModule } from 'ng2-clip';
import { BaseModule, SingleSelectorModule } from '../../../../../../shared/modules';
import { MatTabsModule } from '@angular/material/tabs';
import { ProductFeedTabComponent } from './product-feed-tab.component';

@NgModule( {
    imports: [
        BaseModule,
        ClipModule,
        MatTabsModule
    ],
    declarations: [ProductFeedTabComponent],
    exports: [ProductFeedTabComponent]
})

export class ProductFeedTabModule { }