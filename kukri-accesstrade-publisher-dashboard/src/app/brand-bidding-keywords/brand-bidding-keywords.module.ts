import { NgModule } from '@angular/core';
import { BaseModule, PipesModule } from '../shared/modules';
import { BrandBiddingKeywordsComponent } from './brand-bidding-keywords.component';

@NgModule( {
    imports: [
        BaseModule,
        PipesModule,
    ],
    declarations: [BrandBiddingKeywordsComponent],
    exports: [BrandBiddingKeywordsComponent]
})

export class BrandBiddingKeywordsModule { }
