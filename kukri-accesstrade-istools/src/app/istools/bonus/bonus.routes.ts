import {BaseBonusComponent} from './base-bonus.component';
import {Routes} from '@angular/router';
import {BonusSettingComponent} from "./bonus-setting/bonus-setting.component";

export const BonusRouters: Routes = [
    {
        path: 'bonus',
        component: BaseBonusComponent,
        children: [
            {
                path: 'setting',
                component: BonusSettingComponent,
                pathMatch: 'full'
            }
        ]
    }
];
