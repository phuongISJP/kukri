import { NgModule } from '@angular/core';
import { RewardReportComponent } from './reward-report.component';
import { BaseModule } from '../../../shared/modules';
import { FormsModule } from '@angular/forms';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        InfiniteScrollModule
    ],
    declarations: [RewardReportComponent],
    exports: [RewardReportComponent]
})

export class RewardReportModule { }
