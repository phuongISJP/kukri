import {Routes} from '@angular/router';
import {SitesComponent} from './sites.component';
import {UpdateSubIdsComponent} from './update-sub-ids/update-sub-ids.component';
import {ShowSubIdsComponent} from './show-sub-ids/show-sub-ids.component';
import {UpdatePostbackComponent} from './update-postback/update-postback.component';
import {ShowPostbackComponent} from './show-postback/show-postback.component';


export const SitesRoutes: Routes = [
    {
        path: 'sites',
        component: SitesComponent,
        children: [
            {
                path: '',
                redirectTo: 'list',
                pathMatch: 'full'
            },
            {
                path: 'sub-ids/edit/:siteId',
                component: UpdateSubIdsComponent,
                pathMatch: 'full'
            },
            {
                path: 'sub-ids/show/:siteId',
                component: ShowSubIdsComponent,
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
    }
];
