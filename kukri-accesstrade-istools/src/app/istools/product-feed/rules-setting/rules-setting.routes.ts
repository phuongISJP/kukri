import { Routes } from '@angular/router';
import { RulesSettingComponent } from './rules-setting.component';

export const RulesSettingRoutes: Routes = [
    {
        path: 'rules-setting/:campaignId',
        component: RulesSettingComponent,
        pathMatch: 'full'
    }
];