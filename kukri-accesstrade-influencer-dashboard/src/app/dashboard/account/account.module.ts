import { NgModule } from "@angular/core";
import { BaseModule } from "src/app/shared/modules";
import { SocialMediaAccountsModule } from "../social-media-accounts/social-media-accounts.module";
import { AccountInfoModule } from "./account-info/account-info.module";
import { AccountComponent } from "./account.component";

@NgModule( {
    imports: [
        BaseModule,
        AccountInfoModule,
        SocialMediaAccountsModule
    ],
    declarations: [AccountComponent],
    exports: [AccountComponent]
} )
export class AccountModule {
}