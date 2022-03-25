import { NgModule } from '@angular/core';
import { ClipModule } from 'ng2-clip';
import { BaseModule, PipesModule } from '../../../../../../shared/modules';
import { MatTabsModule } from '@angular/material/tabs';
import { DetailsTabComponent } from './details-tab.component';
import { BrandBiddingComponent } from './brand-bidding/brand-bidding.component';
import { BrandBiddingModule } from './brand-bidding/brand-bidding.module';

@NgModule( {
    imports: [
        BaseModule,
        PipesModule,
        ClipModule,
        BrandBiddingModule
    ],
    declarations: [DetailsTabComponent],
    exports: [DetailsTabComponent],
    entryComponents: [
        BrandBiddingComponent
                  ]
})

export class DetailsTabModule { }