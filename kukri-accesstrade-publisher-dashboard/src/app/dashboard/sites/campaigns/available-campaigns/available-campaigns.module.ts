import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import {
    BaseModule,
    CampaignsSearchModule,
    DirectivesModule,
    PipesModule,
    SearchCheckboxModule
} from '../../../../shared/modules';
import { AvailableCampaignsComponent } from './available-campaigns.component';
import { CampaignTabsModule } from '../campaigns-details/campaign-tabs';
import {
    SimilarCategoryCampaignsModule
} from '../campaigns-details/similar-category-campaigns/similar-category-campaigns.module';
import {
    CreativeDetailsModule
} from '../campaigns-details/creative-details/creative-details.module';
import { MatExpansionModule } from "@angular/material/expansion";

@NgModule( {
    declarations: [AvailableCampaignsComponent],
    imports: [
        BaseModule,
        CampaignsSearchModule,
        CampaignTabsModule,
        FormsModule,
        InfiniteScrollModule,
        MatExpansionModule,
        PipesModule,
        SearchCheckboxModule,
        SimilarCategoryCampaignsModule,
        CreativeDetailsModule,
        DirectivesModule,
    ],
    exports: [AvailableCampaignsComponent]
})

export class AvailableCampaignsModule { }
