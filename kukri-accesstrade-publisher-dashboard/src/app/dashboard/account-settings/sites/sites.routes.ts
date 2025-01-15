import {Routes} from '@angular/router';
import {SitesComponent} from './sites.component';
import {ShowSubIdsComponent} from './show-sub-ids/show-sub-ids.component';
import {UpdatePostbackDialogComponent} from './update-postback-dialog/update-postback-dialog.component';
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
                path: 'sub-ids/show/:siteId',
                component: ShowSubIdsComponent,
                pathMatch: 'full'
            },
            {
                path: 'postback/edit/:siteId',
                component: UpdatePostbackDialogComponent,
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
