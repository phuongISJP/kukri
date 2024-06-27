import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseModule, PipesModule, DateRangePickerModule, NotificationsModule } from '../../shared/modules';
import { NotificationService } from '../../shared';
import { TopComponent } from './top.component';
import {SequenceStepModule} from '../../shared/modules/sequence-step.module';
import { DirectivesModule } from '../../shared/modules/directives.module';

@NgModule( {
    imports: [
        BaseModule,
        PipesModule,
        DateRangePickerModule,
        FormsModule,
        NotificationsModule,
        SequenceStepModule,
        DirectivesModule,
    ],
    providers: [NotificationService],
    declarations: [TopComponent],
    exports: [TopComponent],
})

export class TopModule { }
