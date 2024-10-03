import { NgModule } from '@angular/core';
import { NewRewardReportComponent } from './new-reward-report.component';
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
    declarations: [NewRewardReportComponent],
    exports: [NewRewardReportComponent]
})

export class NewRewardReportModule { }
