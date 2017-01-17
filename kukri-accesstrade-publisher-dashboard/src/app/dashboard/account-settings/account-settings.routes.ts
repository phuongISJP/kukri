import { Routes } from '@angular/router';
import { AccountSettingsComponent } from './account-settings.component';
import { WebsitesRoutes } from './websites/websites.routes';

export const AccountSettingsRoutes: Routes = [
    {
        path: 'account-settings',
        component: AccountSettingsComponent,
        children: [
            ...WebsitesRoutes
        ]
    }
];
