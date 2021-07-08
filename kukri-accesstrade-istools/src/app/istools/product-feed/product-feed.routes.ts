import { Routes } from "@angular/router";
import { ProductFeedComponent } from "./product-feed.component";
import { RulesSettingRoutes } from "./rules-setting/rules-setting.routes";

export const ProductFeedRoutes: Routes = [
    {
        path: 'product-feed',
        component: ProductFeedComponent,
        children: [
            ...RulesSettingRoutes
        ]
    }
];