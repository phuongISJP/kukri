import { Routes } from '@angular/router';
import { WebsitesComponent } from './websites.component';
import { CreateWebsiteComponent } from './create-website/create-website.component';
import { UpdateWebsiteComponent } from './update-website/update-website.component';
import { ShowWebsiteComponent } from './show-website/show-website.component';
import { ListWebsiteComponent } from './list-website/list-website.component';
import { UpdateSubIdComponent } from './update-sub-id/update-sub-id.component';
import { ShowSubIdComponent } from './show-sub-id/show-sub-id.component';
import { UpdatePostBackComponent } from './update-post-back/update-post-back.component';
import { ShowPostBackComponent } from './show-post-back/show-post-back.component';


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
                path: 'sub-id/edit/:websiteId',
                component: UpdateSubIdComponent,
                pathMatch: 'full'
            },
            {
                path: 'sub-id/show/:websiteId',
                component: ShowSubIdComponent,
                pathMatch: 'full'
            },
            {
                path: 'post-back/edit/:websiteId',
                component: UpdatePostBackComponent,
                pathMatch: 'full'
            },
            {
                path: 'post-back/show/:websiteId',
                component: ShowPostBackComponent,
                pathMatch: 'full'
            }
        ]
    }
];
