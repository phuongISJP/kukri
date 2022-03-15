import { NgNavigatorShareService } from 'ng-navigator-share';
import { ClipModule } from 'ng2-clip';
import { PipesModule } from '../../../../shared/modules/pipes.module';
import { NgModule } from '@angular/core';
import { CampaignsDetailsComponent } from './campaigns-details.component';
import { FormsModule } from '@angular/forms';
import { BaseModule, SearchCheckboxModule, CampaignsSearchModule } from 'src/app/shared/modules';
import { MatExpansionModule } from '@angular/material';
import { CampaignService } from 'src/app/shared/services';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import { CampaignTabsComponent } from './campaign-tabs/campaign-tabs.component';
import { CampaignTabsModule } from './campaign-tabs/campaign-tabs.module';
import { SimilarCategoryCampaignsComponent } from './similar-category-campaigns/similar-category-campaigns.component';
import { SimilarCategoryCampaignsModule} from './similar-category-campaigns/similar-category-campaigns.module';

@NgModule({
    declarations: [CampaignsDetailsComponent],
    imports: [
        BaseModule,
        FormsModule,
        MatExpansionModule,
        PipesModule,
        ClipModule,
        InfiniteScrollModule,
        SearchCheckboxModule,
        CampaignsSearchModule,
        CampaignTabsModule,
        SimilarCategoryCampaignsModule
    ],
    exports: [CampaignsDetailsComponent],
    providers: [CampaignService, NgNavigatorShareService],
    entryComponents: [
        CampaignTabsComponent,
        SimilarCategoryCampaignsComponent
    ]
})
export class CampaignsDetailsModule { }
