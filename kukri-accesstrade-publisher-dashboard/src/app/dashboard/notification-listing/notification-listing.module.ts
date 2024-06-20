import { NgModule } from '@angular/core';
import { NotificationListingComponent } from './notification-listing.component';
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";
import { LoaderModule } from "../../shared/modules";

@NgModule( {
    declarations: [NotificationListingComponent],
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        LoaderModule
    ],
    exports: [NotificationListingComponent],
} )

export class NotificationListingModule {
}
