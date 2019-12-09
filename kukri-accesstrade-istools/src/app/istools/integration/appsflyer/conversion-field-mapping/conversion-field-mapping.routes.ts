import { Routes } from "@angular/router";
import { ConversionFieldMappingComponent } from "./conversion-field-mapping.component";
import { DetailComponent } from "./detail/detail.component";
import { NewComponent } from "./new/new.component";
import { EditComponent } from "./edit/edit.component";

export const ConversionFieldMappingRoutes: Routes = [
    {
        path: 'conversion-field-mapping',
        component: ConversionFieldMappingComponent,
        children: [
            {
                path: 'detail/:campaignId',
                component: DetailComponent,
                pathMatch: 'full'
            },
            {
                path: 'new/:campaignId',
                component: NewComponent,
                pathMatch: 'full'
            },
            {
                path: 'edit/:campaignId',
                component: EditComponent,
                pathMatch: 'full'
            }
        ]
    }
];