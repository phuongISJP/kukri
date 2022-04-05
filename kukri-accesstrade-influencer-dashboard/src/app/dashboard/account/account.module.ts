import { NgModule } from "@angular/core";
import { BaseModule } from "src/app/shared/modules";
import { SocialMediaAccountsModule } from "../social-media-accounts/social-media-accounts.module";
import { AccountComponent } from "./account.component";

@NgModule( {
    imports: [
        BaseModule,
        SocialMediaAccountsModule
    ],
    declarations: [AccountComponent],
    exports: [AccountComponent]
} )
export class AccountModule {
}