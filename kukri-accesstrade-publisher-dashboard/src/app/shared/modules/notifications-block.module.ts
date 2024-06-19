import { NgModule } from '@angular/core';
import { NotificationsBlockComponent } from '../components';
import { CommonModule } from '@angular/common';
import { PagingControllerModule } from './paging-controller.module';
import { PipesModule } from './pipes.module';
import { TranslateModule } from '@ngx-translate/core';
import { RouterModule } from '@angular/router';
import { NotificationDetailsModalModule } from "./notification-details-modal.module";

@NgModule( {
    declarations: [NotificationsBlockComponent],
    imports: [
        CommonModule,
        PagingControllerModule,
        PipesModule,
        TranslateModule,
        RouterModule,
        NotificationDetailsModalModule
    ],
    entryComponents: [NotificationsBlockComponent],
    exports: [NotificationsBlockComponent],
} )
export class NotificationsBlockModule {
}
