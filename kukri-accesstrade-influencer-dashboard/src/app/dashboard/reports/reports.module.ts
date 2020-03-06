import { NgModule } from '@angular/core';
import { ReportsComponent } from './reports.component';
import { BaseModule } from '../../shared/modules';
import { FormsModule } from '@angular/forms';
import { ShowRewardsModule } from './show-rewards/show-rewards.module';
import { ShowReportsModule } from './show-reports/show-reports.module';
import { ShowPaymentsModule } from './show-payments/show-payments.module';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        ShowReportsModule,
        ShowRewardsModule,
        ShowPaymentsModule
    ],
    declarations: [ReportsComponent],
    exports: [ReportsComponent]
})

export class ReportsModule { }