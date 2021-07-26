import { Routes } from '@angular/router';
import { ResultPageComponent } from './result-page.component';

export const ResultPageRoutes: Routes = [
    {
        path: 'result-page',
        component: ResultPageComponent,
        pathMatch: 'full'
    }
];
