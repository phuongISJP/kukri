import {Routes} from '@angular/router';
import {BasePropertyComponent} from './base-property.component';
import {PropertyDetailsComponent} from '../property-details/property-details.component';
import {UpdateSiteComponent} from '../update-site/update-site.component';
import {ShowSubIdsComponent} from "../show-sub-ids/show-sub-ids.component";
import {UpdateSubIdsComponent} from "../update-sub-ids/update-sub-ids.component";
import {UpdatePostbackComponent} from "../update-postback/update-postback.component";
import {ShowPostbackComponent} from "../show-postback/show-postback.component";

export const BasePropertyRoutes: Routes = [
    {
        path: 'account-settings/property',
        component: BasePropertyComponent,
        children: [
            {
                path: 'details/:siteId',
                component: PropertyDetailsComponent,
                pathMatch: 'full'
            },
            {
                path: 'edit/:siteId',
                component: UpdateSiteComponent,
                pathMatch: 'full'
            },
            {
                path: 'tracking-url/show/:siteId',
                component: ShowSubIdsComponent,
            },
            {
                path: 'tracking-url/edit/:siteId',
                component: UpdateSubIdsComponent,
                pathMatch: 'full'
            },
            {
                path: 'postback/edit/:siteId',
                component: UpdatePostbackComponent,
                pathMatch: 'full'
            },
            {
                path: 'postback/show/:siteId',
                component: ShowPostbackComponent,
                pathMatch: 'full'
            }
        ]
    },
];
