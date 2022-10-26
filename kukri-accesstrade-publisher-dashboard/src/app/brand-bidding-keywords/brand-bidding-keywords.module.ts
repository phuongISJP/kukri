import { NgModule } from '@angular/core';
import { ClipModule } from 'ng2-clip';
import { BaseModule, PipesModule } from '../shared/modules';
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