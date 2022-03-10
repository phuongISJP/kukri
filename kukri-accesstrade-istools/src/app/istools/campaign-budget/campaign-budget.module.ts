import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";
import { BaseModule } from "../../shared/modules/base.module";
import { CampaignBudgetComponent } from "./campaign-budget.component";
import { EditModule } from "./edit/edit.module";
import { DetailsModule } from "./details/details.module";
import { ListModule } from "./list/list.module";
import { NewModule } from "./new/new.module";

@NgModule( {
    declarations: [ CampaignBudgetComponent ],
    exports: [ CampaignBudgetComponent ],
    imports: [
        BaseModule,
        CommonModule,
        DetailsModule,
        EditModule,
        ListModule,
        NewModule,
        RouterModule
    ]
} )
export class CampaignBudgetModule {
}
