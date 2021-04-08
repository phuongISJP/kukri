import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { BaseModule , PipesModule, MultiSelectorModule } from '../../../../shared/modules';
import { CampaignAdvancedSearchComponent } from './campaign-advanced-search.component';
import { DecodeStringPipe } from '../../../../shared/pipes';
@NgModule( {
    imports: [
        BaseModule ,
        FormsModule,
        PipesModule,
        MultiSelectorModule
    ],
    declarations: [CampaignAdvancedSearchComponent],
    exports: [CampaignAdvancedSearchComponent],
    providers: [DecodeStringPipe]
})

export class CampaignAdvancedSearchModule { }
