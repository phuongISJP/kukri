import { Routes } from '@angular/router';
import { TopComponent } from './top.component';

export const TopRoutes: Routes = [
    {
        path: '',
        component: TopComponent,
        pathMatch: 'full'
    }
];
