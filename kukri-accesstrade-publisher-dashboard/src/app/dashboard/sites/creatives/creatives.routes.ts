import { Routes } from "@angular/router"
import { CreativesComponent } from "./creatives.component";
import { VouchersComponent } from "./vouchers/vouchers.component";

export const CreativesRoutes: Routes = [
    {
        path: 'creatives',
        component: CreativesComponent,
        children: [
            {
                path: 'vouchers',
                component: VouchersComponent,
                pathMatch: 'full'
            }
        ]
    }
];