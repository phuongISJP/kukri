import {BaseBonusComponent} from './base-bonus.component';
import {Routes} from '@angular/router';
import {BonusSettingComponent} from "./bonus-setting/bonus-setting.component";
import {SiteIdsComponent} from "./bonus-setting/site-ids/site-ids.component";

export const BonusRouters: Routes = [
    {
        path: 'bonus',
        component: BaseBonusComponent,
        children: [
            {
                path: 'setting',
                component: BonusSettingComponent,
                pathMatch: 'full'
            },
            {
                path: 'setting/bonus-details/:id/site-ids',
                component: SiteIdsComponent,
                pathMatch: 'full'
            }
        ]
    }
];
