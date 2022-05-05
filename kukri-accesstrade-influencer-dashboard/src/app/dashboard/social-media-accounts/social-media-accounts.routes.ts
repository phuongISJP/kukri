import { Routes } from "@angular/router";
import { AddAccountComponent } from "./add-account/add-account.component";
import { SocialMediaAccountDetailsComponent } from "./social-media-account-details/social-media-account-details.component";
import { SocialMediaAccountEditorComponent } from "./social-media-account-editor/social-media-account-editor.component";
import { SocialMediaAccountInfoComponent } from "./social-media-account-info/social-media-account-info.component";
import { SocialMediaAccountsComponent } from "./social-media-accounts.component";

export const SocialMediaAccountsRoutes: Routes = [
    {
        path: 'social-media-accounts',
        component: SocialMediaAccountsComponent,
        children: [
            {
                path: '',
                component: SocialMediaAccountInfoComponent,
                pathMatch: 'full',
                data:{ animation: 'SocialMediaAccountInfo'}
            },
            {
                path: 'add-account',
                component: AddAccountComponent,
                pathMatch: 'full',
                data:{ animation: 'AddSocialMediaAccount'}
            },
            {
                path: ':accountId/account-details',
                component: SocialMediaAccountDetailsComponent,
                pathMatch: 'full',
                data:{ animation: 'SocialMediaAccountDetails'}  
            },
            {
                path: 'edit/:accountId',
                component: SocialMediaAccountEditorComponent,
                pathMatch: 'full',
                data:{ animation: 'EditSocialMediaAccount'}
            },
        ]
    }
];