import { NgModule } from '@angular/core';
import { BaseModule, PipesModule } from '../../../shared/modules';
import { FormsModule } from '@angular/forms';
import { LastestReportComponent } from './lastest-report.component';
import { InfiniteScrollModule } from 'ngx-infinite-scroll'

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        InfiniteScrollModule,
        PipesModule
    ],
    declarations: [LastestReportComponent],
    exports: [LastestReportComponent]
})

export class LastestReportModule { }