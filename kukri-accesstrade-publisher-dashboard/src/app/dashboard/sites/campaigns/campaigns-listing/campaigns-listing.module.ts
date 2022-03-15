import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatExpansionModule } from '@angular/material';
import { ClipModule } from 'ng2-clip';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import {
    BaseModule,
    CampaignsSearchModule,
    PipesModule,
    SearchCheckboxModule
} from '../../../../shared/modules';
import { CampaignService } from '../../../../shared/services';
import { CampaignsListingComponent } from './campaigns-listing.component';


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
