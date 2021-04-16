import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseModule, PipesModule, DateRangePickerModule, NotificationsModule } from '../../shared/modules';
import { NotificationService } from '../../shared/services';
import { TopComponent } from './top.component';

@NgModule( {
    imports: [
        BaseModule,
        PipesModule,
        DateRangePickerModule,
        FormsModule,
        NotificationsModule
    ],
    providers: [NotificationService],
    declarations: [TopComponent],
    exports: [TopComponent]
})

export class TopModule { }