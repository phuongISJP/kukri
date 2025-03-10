import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import {
    BaseModule,
    CampaignsSearchModule,
    PipesModule,
    SearchCheckboxModule
} from 'src/app/shared/modules';
import { CampaignService } from '../../../../../shared';
import { CreativeDetailsComponent } from './creative-details.component';
import { CreativeTabsModule } from './creative-tabs/creative-tabs.module';
import { NgImageSliderModule } from 'ng-image-slider';
import { DirectivesModule } from '../../../../../shared/modules';
import {
    AffiliateLinksTabModule
} from './creative-tabs/affiliate-links-tab/affiliate-links-tab.module';
import {
    CustomLinksTabModule
} from './creative-tabs/custom-links-tab/custom-links-tab.module';
import { MatExpansionModule } from "@angular/material/expansion";

@NgModule({
    declarations: [CreativeDetailsComponent],
    imports: [
        BaseModule,
        CampaignsSearchModule,
        CreativeTabsModule,
        FormsModule,
        InfiniteScrollModule,
        MatExpansionModule,
        PipesModule,
        SearchCheckboxModule,
        NgImageSliderModule,
        DirectivesModule,
    AffiliateLinksTabModule,
        CustomLinksTabModule,
    ],
    exports: [CreativeDetailsComponent],
    providers: [CampaignService, NgNavigatorShareService]
})
export class CreativeDetailsModule { }
