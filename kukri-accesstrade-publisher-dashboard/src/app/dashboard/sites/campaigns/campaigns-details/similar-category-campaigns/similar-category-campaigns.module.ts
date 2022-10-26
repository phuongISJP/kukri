import { NgModule } from '@angular/core';

import { SimilarCategoryCampaignsComponent } from './similar-category-campaigns.component';
import { BaseModule, PipesModule } from '../../../../../shared/modules';

@NgModule({
    imports: [
        BaseModule ,
        PipesModule
    ],
    declarations: [SimilarCategoryCampaignsComponent],
    exports: [SimilarCategoryCampaignsComponent]
})

export class SimilarCategoryCampaignsModule { }