import { NgNavigatorShareService } from 'ng-navigator-share';
import { ClipModule } from 'ng2-clip';
import { PipesModule } from '../../../../shared/modules/pipes.module';
import { NgModule } from '@angular/core';
import { CampaignsListingComponent } from './campaigns-listing.component';
import { FormsModule } from '@angular/forms';
import { BaseModule, SearchCheckboxModule, CampaignsSearchModule } from 'src/app/shared/modules';
import { MatExpansionModule } from '@angular/material';
import { CampaignService } from 'src/app/shared/services';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';

@NgModule({
  declarations: [CampaignsListingComponent],
  imports: [
    BaseModule,
    FormsModule,
    MatExpansionModule,
    PipesModule,
    ClipModule,
    InfiniteScrollModule,
    SearchCheckboxModule,
    CampaignsSearchModule
  ],
  exports: [CampaignsListingComponent],
  providers: [CampaignService, NgNavigatorShareService]
})
export class CampaignsListingModule { }
