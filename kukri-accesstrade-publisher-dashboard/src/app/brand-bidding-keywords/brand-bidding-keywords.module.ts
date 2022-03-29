import { NgModule } from '@angular/core';
import { ClipModule } from 'ng2-clip';
import { BaseModule, PipesModule } from '../shared/modules';
import { MatTabsModule } from '@angular/material/tabs';
import { BrandBiddingKeywordsComponent } from './brand-bidding-keywords.component';

@NgModule( {
    imports: [
        BaseModule,
        PipesModule,
        ClipModule
    ],
    declarations: [BrandBiddingKeywordsComponent],
    exports: [BrandBiddingKeywordsComponent]
})

export class BrandBiddingKeywordsModule { }