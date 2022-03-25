import { NgModule } from '@angular/core';
import { ClipModule } from 'ng2-clip';
import { BaseModule, PipesModule } from '../../../../../../../shared/modules';
import { MatTabsModule } from '@angular/material/tabs';
import { BrandBiddingComponent } from './brand-bidding.component';

@NgModule( {
    imports: [
        BaseModule,
        PipesModule,
        ClipModule
    ],
    declarations: [BrandBiddingComponent],
    exports: [BrandBiddingComponent]
})

export class BrandBiddingModule { }