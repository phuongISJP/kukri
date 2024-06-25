import { Routes } from "@angular/router";
import { ProductFeedComponent } from "./product-feed.component";
import { RulesSettingRoutes } from "./rules-setting/rules-setting.routes";
import { ProductFeedListRoutes } from "./product-feed-list/product-feed-list.routes";
import { AddProductFeedRoutes } from "./add-product-feed/add-product-feed.routes";

export const ProductFeedRoutes: Routes = [
    {
        path: 'product-feed',
        component: ProductFeedComponent,
        children: [
            ...RulesSettingRoutes,
            ...ProductFeedListRoutes,
            ...AddProductFeedRoutes
        ]
    }
];