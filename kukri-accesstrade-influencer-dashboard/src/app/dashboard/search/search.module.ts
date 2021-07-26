import { NgModule } from '@angular/core';
import { BaseModule } from '../../shared/modules';
import { FormsModule } from '@angular/forms';
import { SearchComponent } from './search.component'
import { InfiniteScrollModule } from 'ngx-infinite-scroll';


@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        InfiniteScrollModule
    ],
    declarations: [SearchComponent],
    exports: [SearchComponent]
} )
export class ResultPageModule { }
