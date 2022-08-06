import { NgModule } from "@angular/core";
import { BaseModule } from "src/app/shared/modules";
import { SocialMediaAccountsModule } from "../social-media-accounts/social-media-accounts.module";
import { AccountInfoModule } from "./account-info/account-info.module";
import { AccountProfileModule } from "./account-profile/account-profile.module";
import { AccountComponent } from "./account.component";
import { AccountEditModule } from "./account-edit/account-edit.module";
import { ReferralCampaignModule } from "./referral-campaign/referral-campaign.module";

@NgModule( {
    imports: [
        BaseModule,
        AccountInfoModule,
        AccountProfileModule,
        AccountEditModule,
        SocialMediaAccountsModule,
        ReferralCampaignModule
    ],
    declarations: [AccountComponent],
    exports: [AccountComponent]
} )
export class AccountModule {
}