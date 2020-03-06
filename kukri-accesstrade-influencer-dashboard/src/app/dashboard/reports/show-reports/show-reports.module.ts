import { NgModule } from '@angular/core';
import { BaseModule, PipesModule } from '../../../shared/modules';
import { FormsModule } from '@angular/forms';
import { ShowReportsComponent } from './show-reports.component';
import { InfiniteScrollModule } from 'ngx-infinite-scroll'

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        InfiniteScrollModule,
        PipesModule
    ],
    declarations: [ShowReportsComponent],
    exports: [ShowReportsComponent]
})

export class ShowReportsModule { }