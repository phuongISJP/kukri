import { Routes } from '@angular/router';
import { TopComponent } from './top.component';

export const NewTopRoutes: Routes = [
    {
        path: '',
        component: TopComponent,
        pathMatch: 'full'
    }
];
