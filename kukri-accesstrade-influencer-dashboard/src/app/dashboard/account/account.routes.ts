import { Routes } from "@angular/router";
import { BankAccountRoutes } from "../bank-account/bank-account.routes";
import { SocialMediaAccountsRoutes } from "../social-media-accounts/social-media-accounts.routes";
import { AccountComponent } from "./account.component";

export const AccountRoutes: Routes = [
    {
        path: 'account',
        component: AccountComponent,
        children: [
                ...SocialMediaAccountsRoutes,
                ...BankAccountRoutes
        ]
    }
];
