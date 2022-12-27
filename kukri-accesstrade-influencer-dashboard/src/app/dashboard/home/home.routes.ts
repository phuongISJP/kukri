import { Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import {NotificationComponent} from '../../shared';

export const HomeRoutes: Routes = [
    {
        path: '',
        component: HomeComponent,
        pathMatch: 'full'
    },
];
