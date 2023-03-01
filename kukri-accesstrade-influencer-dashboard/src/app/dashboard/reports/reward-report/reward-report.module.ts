import { NgModule } from '@angular/core';
import { RewardReportComponent } from './reward-report.component';
import { BaseModule } from '../../../shared/modules';
import { FormsModule } from '@angular/forms';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        InfiniteScrollModule,
        BrowserAnimationsModule
    ],
    declarations: [RewardReportComponent],
    exports: [RewardReportComponent]
})

export class RewardReportModule { }
