import { Routes } from '@angular/router';
import { CreativeSearchComponent } from './creative-search.component';

export const CreativeSearchRoutes: Routes = [
    {
        path: 'e-commerce',
        component: CreativeSearchComponent,
        pathMatch: 'full'
    },
    {
        path: 'financial',
        component: CreativeSearchComponent,
        pathMatch: 'full'
    },
    {
        path: 'others',
        component: CreativeSearchComponent,
        pathMatch: 'full'
    }
];
