import { NgModule } from '@angular/core';
import { BaseModule } from '../../shared/modules';
import { FormsModule } from '@angular/forms';
import { ResultPageComponent } from './result-page.component'
import { InfiniteScrollModule } from 'ngx-infinite-scroll';


@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        InfiniteScrollModule
    ],
    declarations: [ResultPageComponent],
    exports: [ResultPageComponent]
} )
export class ResultPageModule { }
