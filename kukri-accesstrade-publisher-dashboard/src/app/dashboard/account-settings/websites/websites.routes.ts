import { Routes } from '@angular/router';
import { WebsitesComponent } from './websites.component';
import { CreateWebsiteComponent } from './create-website/create-website.component';
import { UpdateWebsiteComponent } from './update-website/update-website.component';
import { ShowWebsiteComponent } from './show-website/show-website.component';
import { ListWebsiteComponent } from './list-website/list-website.component';
import { UpdateSubIdsComponent } from './update-sub-ids/update-sub-ids.component';
import { ShowSubIdsComponent } from './show-sub-ids/show-sub-ids.component';
import { UpdatePostbackComponent } from './update-postback/update-postback.component';
import { ShowPostbackComponent } from './show-postback/show-postback.component';


export const WebsitesRoutes: Routes = [
    {
        path: 'websites',
        component: WebsitesComponent,
        children: [
            {
                path: '',
                redirectTo: 'list',
                pathMatch: 'full'
            },
            {
                path: 'new',
                component: CreateWebsiteComponent,
                pathMatch: 'full'
            },
            {
                path: 'edit/:websiteId',
                component: UpdateWebsiteComponent,
                pathMatch: 'full'
            },
            {
                path: 'show/:websiteId',
                component: ShowWebsiteComponent,
                pathMatch: 'full'
            },
            {
                path: 'list',
                component: ListWebsiteComponent,
                pathMatch: 'full'
            },
            {
                path: 'sub-ids/edit/:websiteId',
                component: UpdateSubIdsComponent,
                pathMatch: 'full'
            },
            {
                path: 'sub-ids/show/:websiteId',
                component: ShowSubIdsComponent,
                pathMatch: 'full'
            },
            {
                path: 'postback/edit/:websiteId',
                component: UpdatePostbackComponent,
                pathMatch: 'full'
            },
            {
                path: 'postback/show/:websiteId',
                component: ShowPostbackComponent,
                pathMatch: 'full'
            }
        ]
    }
];
