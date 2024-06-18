import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    BaseModule,
    DateRangePickerModule,
    LatestCampaignsModule,
    MiniCampaignListModule,
    NotificationsModule,
    PipesModule,
    YourLifetimeRewardModule
} from '../../shared/modules';
import { NotificationService } from '../../shared';
import { TopComponent } from './top.component';
import { SequenceStepModule } from '../../shared/modules/sequence-step.module';
import { DirectivesModule } from '../../shared/modules/directives.module';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';

@NgModule( {
    imports: [
        BaseModule,
        PipesModule,
        DateRangePickerModule,
        FormsModule,
        NotificationsModule,
        SequenceStepModule,
        DirectivesModule,
        SequenceStepModule,
        DirectivesModule,
        YourLifetimeRewardModule,
        MiniCampaignListModule,
        NgbCarouselModule,
        LatestCampaignsModule,
        PipesModule
    ],
    providers: [NotificationService],
    declarations: [TopComponent],
    exports: [TopComponent],
})

export class TopModule { }
