import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatExpansionModule } from '@angular/material';
import { ClipModule } from 'ng2-clip';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import {
    BaseModule,
    CampaignsSearchModule,
    PipesModule,
    SearchCheckboxModule
} from '../../../../shared/modules';
import { AvailableCampaignsComponent } from './available-campaigns.component';
import { CampaignTabsComponent } from '../campaigns-details/campaign-tabs/campaign-tabs.component';
import { CampaignTabsModule } from '../campaigns-details/campaign-tabs/campaign-tabs.module';
import { SimilarCategoryCampaignsComponent } from '../campaigns-details/similar-category-campaigns/similar-category-campaigns.component';
import { SimilarCategoryCampaignsModule} from '../campaigns-details/similar-category-campaigns/similar-category-campaigns.module';

@NgModule( {
    declarations: [ AvailableCampaignsComponent ],
    imports: [
        BaseModule,
        CampaignsSearchModule,
        CampaignTabsModule,
        ClipModule,
        FormsModule,
        InfiniteScrollModule,
        MatExpansionModule,
        PipesModule,
        SearchCheckboxModule,
        SimilarCategoryCampaignsModule
    ],
    exports: [ AvailableCampaignsComponent ],
    entryComponents: [ CampaignTabsComponent, SimilarCategoryCampaignsComponent ]
})

export class AvailableCampaignsModule { }
