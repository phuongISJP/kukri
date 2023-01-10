import { Routes } from '@angular/router';
import {LinkComponent} from './link.component';
import {LinkInfoComponent} from './link-info/link-info.component';
import {LinkAddComponent} from './link-add/link-add.component';
import {LinkEditComponent} from './link-edit/link-edit.component';
import {LinkDetailsComponent} from './link-details/link-details.component';

export const LinkRoutes: Routes = [
    {
        path: 'links',
        component: LinkComponent,
        children: [
            {
                path: '',
                component: LinkInfoComponent,
                pathMatch: 'full',
                data: { animation: 'LinkInfo'}
            },
            {
                path: 'link-add',
                component: LinkAddComponent,
                pathMatch: 'full',
                data: { animation: 'LinkAdd'}
            },
            {
                path: 'link-details/:creativeId',
                component: LinkDetailsComponent,
                pathMatch: 'full',
                data: { animation: 'LinkDetails'}
            },
            {
                path: 'link-edit',
                component: LinkEditComponent,
                pathMatch: 'full',
                data: { animation: 'LinkEdit'}
            },
        ]
    }
];
