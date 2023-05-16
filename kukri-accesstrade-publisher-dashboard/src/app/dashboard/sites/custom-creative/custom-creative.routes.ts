import { Routes } from '@angular/router';
import { CustomCreativeComponent } from './custom-creative.component';

export const CustomCreativeRoutes: Routes = [
    {
        path: 'custom-creative',
        component: CustomCreativeComponent,
        pathMatch: 'full'
    }
]
