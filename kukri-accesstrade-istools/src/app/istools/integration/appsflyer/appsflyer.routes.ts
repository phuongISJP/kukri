import { Routes } from "@angular/router";
import { AppsflyerComponent } from "./appsflyer.component";
import { ConversionFieldMappingRoutes } from "./conversion-field-mapping/conversion-field-mapping.routes";

export const AppsflyerRoutes: Routes = [
    {
        path: 'appsflyer',
        component: AppsflyerComponent,
        children: [
            ...ConversionFieldMappingRoutes
        ]
    }
];