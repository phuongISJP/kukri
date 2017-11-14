import { Routes } from '@angular/router';
import { FaqsComponent } from './faqs.component';

export const FaqsRoutes: Routes = [
    {
        path: 'faqs',
        component: FaqsComponent,
        pathMatch: 'full'
    }
];
