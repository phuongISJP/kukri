import { Routes } from '@angular/router';
import { SmartLinkTagComponent } from "./smart-link-tag.component";

export const SmartLinkTagRoutes: Routes = [
    {
        path: 'smart-link-tag',
        component: SmartLinkTagComponent,
        pathMatch: 'full'
    }
];