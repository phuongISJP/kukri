import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatExpansionModule } from '@angular/material';
import { ClipModule } from 'ng2-clip';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import { BaseModule, CampaignsSearchModule, PipesModule, SearchCheckboxModule } from 'src/app/shared/modules';
import { CampaignService } from '../../../../shared/services';
import { CreativeDetailsComponent } from './creative-details.component';
import { CreativeTabsComponent } from './creative-tabs/creative-tabs.component';
import { CreativeTabsModule } from './creative-tabs/creative-tabs.module';
import { SimilarCategoryCampaignsComponent } from '../campaigns-details/similar-category-campaigns/similar-category-campaigns.component';
import { SimilarCategoryCampaignsModule} from '../campaigns-details/similar-category-campaigns/similar-category-campaigns.module';

@NgModule({
    declarations: [CreativeDetailsComponent],
    imports: [
        BaseModule,
        CampaignsSearchModule,
        CreativeTabsModule,
        ClipModule,
        FormsModule,
        InfiniteScrollModule,
        MatExpansionModule,
        PipesModule,
        SearchCheckboxModule,
        SimilarCategoryCampaignsModule
    ],
    exports: [CreativeDetailsComponent],
    providers: [CampaignService, NgNavigatorShareService],
    entryComponents: [
        CreativeTabsComponent,
        SimilarCategoryCampaignsComponent
    ]
})
export class CreativeDetailsModule { }
