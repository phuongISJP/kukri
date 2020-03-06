import { NgModule } from '@angular/core';
import { BaseModule, PipesModule } from '../../../shared/modules';
import { FormsModule } from '@angular/forms';
import { ShowPaymentsComponent } from './show-payments.component';
import { InfiniteScrollModule } from 'ngx-infinite-scroll'

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        InfiniteScrollModule,
        PipesModule
    ],
    declarations: [ShowPaymentsComponent],
    exports: [ShowPaymentsComponent]
})

export class ShowPaymentsModule { }