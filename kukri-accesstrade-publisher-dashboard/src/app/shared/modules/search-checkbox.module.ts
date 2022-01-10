import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { SearchCheckboxComponent } from '../components';

@NgModule( {
    imports: [CommonModule, FormsModule],
    declarations: [SearchCheckboxComponent],
    exports: [SearchCheckboxComponent]
})

export class SearchCheckboxModule { }