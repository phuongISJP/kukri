import {
    BaseModule,
    DirectivesModule,
    MinimumPaymentModule,
    PipesModule
} from "../../shared/modules";
import { NgModule } from "@angular/core";
import { SitesModule } from "../sites/sites.module";
import { BankAccountModule } from "./bank-account";
import { PublisherAccountModule } from "./publisher-account";
import { BasePropertyModule } from "./sites";
import { AtNoticeModule } from "../../shared/modules/at-notice.module";
import { AccountSettingsComponent } from "./account-settings.component";

@NgModule( {
    imports: [
        BaseModule,
        SitesModule,
        BankAccountModule,
        PublisherAccountModule,
        BasePropertyModule,
        PipesModule,
        DirectivesModule,
        MinimumPaymentModule,
        AtNoticeModule,
    ],
    declarations: [AccountSettingsComponent],
    exports: [AccountSettingsComponent]
})

export class AccountSettingsModule { }
