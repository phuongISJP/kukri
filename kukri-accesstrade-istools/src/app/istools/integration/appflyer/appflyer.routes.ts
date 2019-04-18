import { Route } from "@angular/router";
import { AppflyerComponent } from "./appflyer.component";
import { ConversionFieldMappingComponent } from "./conversion-field-mapping/conversion-field-mapping.component";

export const AppflyerRoutes: Route[] = [
    {
        path: 'appflyer',
        component: AppflyerComponent,
        children: [
            {
                path: 'conversion-field-mapping',
                component: ConversionFieldMappingComponent,
                pathMatch: 'full'
            }
        ]
    }
];