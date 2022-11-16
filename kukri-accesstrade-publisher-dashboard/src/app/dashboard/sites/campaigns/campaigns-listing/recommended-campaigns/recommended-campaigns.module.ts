import { NgNavigatorShareService } from 'ng-navigator-share';
import { ClipModule } from 'ng2-clip';
import { PipesModule } from '../../../../../shared/modules/pipes.module';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseModule, SearchCheckboxModule } from 'src/app/shared/modules';
import { MatExpansionModule } from '@angular/material';
import { CampaignService } from 'src/app/shared/services';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import { RecommendedCampaignsComponent } from './recommended-campaigns.component';

@NgModule({
  declarations: [RecommendedCampaignsComponent],
  imports: [
    BaseModule,
    FormsModule,
    MatExpansionModule,
    PipesModule,
    ClipModule,
    InfiniteScrollModule,
    SearchCheckboxModule
  ],
  exports: [RecommendedCampaignsComponent],
  providers: [CampaignService, NgNavigatorShareService]
})
export class RecommendedCampaignsModule { }
