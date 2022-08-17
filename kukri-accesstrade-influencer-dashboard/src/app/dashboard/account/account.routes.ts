import { AccountInfoComponent } from './account-info/account-info.component';
import { Routes } from "@angular/router";
import { BankAccountRoutes } from "../bank-account/bank-account.routes";
import { SocialMediaAccountsRoutes } from "../social-media-accounts/social-media-accounts.routes";
import { AccountComponent } from "./account.component";
import { AccountProfileComponent } from './account-profile/account-profile.component';
import { AccountEditComponent } from './account-edit/account-edit.component';
import { ReferralCampaignRoutes } from "./referral-campaign/referral-campaign.routes";

export const AccountRoutes: Routes = [
    {
        path: 'account',
        component: AccountComponent,
        children: [
            {
                path: '',
                component: AccountInfoComponent,
                pathMatch: 'full',
                data:{ animation: 'account'}
            },
            {
                path: 'profile',
                component: AccountProfileComponent,
                pathMatch: 'full'
            },
            {
                path: 'edit',
                component: AccountEditComponent,
                pathMatch: 'full',
                data:{ animation: 'editProfile'}
            },
            ...SocialMediaAccountsRoutes,
            ...BankAccountRoutes,
            ...ReferralCampaignRoutes
        ]
    }
];
