import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BaseModule } from '../../shared';
import { CampaignBudgetComponent } from './campaign-budget.component';
import { EditModule } from './edit';
import { DetailsModule } from './details';
import { ListModule } from './list';
import { NewModule } from './new';
import { FormsModule } from "@angular/forms";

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
        RouterModule,
        FormsModule
    ]
} )
export class CampaignBudgetModule {
}
