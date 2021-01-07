import { Routes } from '@angular/router';
import { AiOptimizerComponent } from './ai-optimizer.component';

export const AiOptimizerRoutes: Routes = [
    {
        path: 'ai-optimizer',
        component: AiOptimizerComponent,
        pathMatch: 'full'
    }
];
