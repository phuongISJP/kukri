import { Routes } from '@angular/router';
import { SearchComponent } from './search.component';

export const ResultPageRoutes: Routes = [
    {
        path: 'result-page',
        component: SearchComponent,
        pathMatch: 'full'
    }
];
