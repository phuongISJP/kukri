import { NgModule } from '@angular/core';
import { RewardReportComponent } from './reward-report.component';
import { BaseModule, PipesModule } from '../../../shared/modules';
import { FormsModule } from '@angular/forms';
import { InfiniteScrollModule } from 'ngx-infinite-scroll'

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        PipesModule,
        InfiniteScrollModule
    ],
    declarations: [RewardReportComponent],
    exports: [RewardReportComponent]
})

export class RewardReportModule { }