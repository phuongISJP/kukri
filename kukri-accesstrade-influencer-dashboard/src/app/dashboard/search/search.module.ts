import { NgModule } from '@angular/core';
import { SearchComponent } from './search.component';
import { BaseModule } from '../../shared/modules';
import { FormsModule } from '@angular/forms';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule
    ],
    declarations: [SearchComponent],
    exports: [SearchComponent]
})

export class SearchModule { }