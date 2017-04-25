import { Routes } from '@angular/router';
import { SitesComponent } from './sites.component';
import { CreateSiteComponent } from './create-site/create-site.component';
import { UpdateSiteComponent } from './update-site/update-site.component';
import { ShowSiteComponent } from './show-site/show-site.component';
import { ListSiteComponent } from './list-sites/list-sites.component';
import { UpdateSubIdsComponent } from './update-sub-ids/update-sub-ids.component';
import { ShowSubIdsComponent } from './show-sub-ids/show-sub-ids.component';
import { UpdatePostbackComponent } from './update-postback/update-postback.component';
import { ShowPostbackComponent } from './show-postback/show-postback.component';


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
                path: 'new',
                component: CreateSiteComponent,
                pathMatch: 'full'
            },
            {
                path: 'edit/:siteId',
                component: UpdateSiteComponent,
                pathMatch: 'full'
            },
            {
                path: 'show/:siteId',
                component: ShowSiteComponent,
                pathMatch: 'full'
            },
            {
                path: 'list',
                component: ListSiteComponent,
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
