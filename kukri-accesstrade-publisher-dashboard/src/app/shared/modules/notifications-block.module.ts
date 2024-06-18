import { NgModule } from '@angular/core';
import { NotificationsBlockComponent } from '../components';
import { CommonModule } from "@angular/common";
import { PagingControllerModule } from "./paging-controller.module";
import { PipesModule } from "./pipes.module";
import { TranslateModule } from "@ngx-translate/core";

@NgModule( {
    declarations: [NotificationsBlockComponent],
    imports: [
        CommonModule,
        PagingControllerModule,
        PipesModule,
        TranslateModule
    ],
    exports: [NotificationsBlockComponent],
} )
export class NotificationsBlockModule {
}
