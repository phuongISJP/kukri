import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseModule, PipesModule, DateRangePickerModule, NotificationsModule } from '../../shared/modules';
import {NotificationService, StepStatus} from '../../shared';
import { TopComponent } from './top.component';
import {SequenceStepModule} from '../../shared/modules/sequence-step.module';

@NgModule( {
    imports: [
        BaseModule,
        PipesModule,
        DateRangePickerModule,
        FormsModule,
        NotificationsModule,
        SequenceStepModule
    ],
    providers: [NotificationService],
    declarations: [TopComponent],
    exports: [TopComponent],
})

export class TopModule { }