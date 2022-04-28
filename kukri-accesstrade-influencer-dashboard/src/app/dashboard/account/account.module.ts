import { NgModule } from "@angular/core";
import { BaseModule } from "src/app/shared/modules";
import { SocialMediaAccountsModule } from "../social-media-accounts/social-media-accounts.module";
import { AccountInfoModule } from "./account-info/account-info.module";
import { AccountProfileModule } from "./account-profile/account-profile.module";
import { AccountComponent } from "./account.component";
import { AccountEditComponent } from './account-edit/account-edit.component';
import { AccountEditModule } from "./account-edit/account-edit.module";

@NgModule( {
    imports: [
        BaseModule,
        AccountInfoModule,
        AccountProfileModule,
        AccountEditModule,
        SocialMediaAccountsModule
    ],
    declarations: [AccountComponent],
    exports: [AccountComponent]
} )
export class AccountModule {
}