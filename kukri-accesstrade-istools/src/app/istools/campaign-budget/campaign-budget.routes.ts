import { Routes } from "@angular/router";
import { CampaignBudgetComponent } from "./campaign-budget.component";
import { DetailsComponent } from "./details/details.component";
import { EditComponent } from "./edit/edit.component";
import { ListComponent } from "./list/list.component";
import { NewComponent } from "./new/new.component";

export const CampaignBudgetRoutes: Routes = [
    {
        path: 'campaign-budget',
        component: CampaignBudgetComponent,
        children: [
            {
                path: 'detail/:campaignId/:budgetId',
                component: DetailsComponent,
                pathMatch: 'full'
            },
            {
                path: 'edit/:campaignId/:budgetId',
                component: EditComponent,
                pathMatch: 'full'
            },
            {
                path: 'list/:campaignId',
                component: ListComponent,
                pathMatch: 'full'
            },
            {
                path: 'new/:campaignId',
                component: NewComponent,
                pathMatch: 'full'
            },
        ]
    }
];
