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
} from 'src/app/shared/modules';
import { CampaignService } from '../../../../../shared';
import { CreativeDetailsComponent } from './creative-details.component';
import { CreativeTabsComponent } from './creative-tabs';
import { CreativeTabsModule } from './creative-tabs/creative-tabs.module';
import { NgImageSliderModule } from 'ng-image-slider';
import { DirectivesModule } from '../../../../../shared/modules';
import {
    AffiliateLinksTabModule
} from './creative-tabs/affiliate-links-tab/affiliate-links-tab.module';
import {
    CustomLinksTabModule
} from './creative-tabs/custom-links-tab/custom-links-tab.module';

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
        NgImageSliderModule,
        DirectivesModule,
        AffiliateLinksTabModule,
        CustomLinksTabModule,
    ],
    exports: [CreativeDetailsComponent],
    providers: [CampaignService, NgNavigatorShareService],
    entryComponents: [
        CreativeTabsComponent
    ]
})
export class CreativeDetailsModule { }
