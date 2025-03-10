import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    BaseModule,
    DateRangePickerModule,
    LatestCampaignsModule,
    MiniCampaignListModule,
    NotificationsBlockModule,
    NotificationsModule,
    PipesModule,
    YourLifetimeRewardModule
} from '../../shared/modules';
import { NotificationService } from '../../shared';
import { TopComponent } from './top.component';
import { SequenceStepModule } from '../../shared/modules/sequence-step.module';
import { DirectivesModule } from '../../shared/modules/directives.module';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
import { PagingControllerModule } from '../../shared/modules/paging-controller.module';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';
import { DateRangePickerDirective } from "../../shared/directives/daterangepicker";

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
        PipesModule,
        PagingControllerModule,
        NotificationsBlockModule,
        NgxSkeletonLoaderModule,
        DateRangePickerDirective,
    ],
    providers: [NotificationService],
    declarations: [TopComponent],
    exports: [TopComponent],
})

export class TopModule { }
