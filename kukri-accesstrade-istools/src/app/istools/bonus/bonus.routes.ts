import {BaseBonusComponent} from './base-bonus.component';
import {Routes} from '@angular/router';
import {RegisterCsvComponent} from './fixed-bonus';

export const BonusRouters: Routes = [
    {
        path: 'bonus',
        component: BaseBonusComponent,
        children: [
            {
                path: 'fixed-bonus/register-csv',
                component: RegisterCsvComponent,
                pathMatch: 'full'
            }
        ]

    }
];