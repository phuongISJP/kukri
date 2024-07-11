import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";
import { LoaderModule } from "../../shared/modules";
import { NotificationListingComponent } from "./notification-listing.component";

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
