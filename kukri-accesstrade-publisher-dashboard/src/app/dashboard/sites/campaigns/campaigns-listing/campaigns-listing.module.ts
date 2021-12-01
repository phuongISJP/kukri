import { NgNavigatorShareService } from 'ng-navigator-share';
import { ClipModule } from 'ng2-clip';
import { PipesModule } from '../../../../shared/modules/pipes.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CampaignsListingComponent } from './campaigns-listing.component';
import { FormsModule } from '@angular/forms';
import { BaseModule, LoaderModule, MultiCheckboxModule, MultiSelectorModule, SingleAutocompleteModule, SingleSelectorModule } from 'src/app/shared/modules';
import { MatExpansionModule } from '@angular/material';
import { CampaignService } from 'src/app/shared/services';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';

@NgModule({
  declarations: [CampaignsListingComponent],
  imports: [
    BaseModule,
    FormsModule,
    SingleAutocompleteModule,
    SingleSelectorModule,
    MatExpansionModule,
    PipesModule,
    ClipModule,
    InfiniteScrollModule,
    MultiCheckboxModule,
    MultiSelectorModule
  ],
  exports: [CampaignsListingComponent],
  providers: [CampaignService, NgNavigatorShareService]
})
export class CampaignsListingModule { }
