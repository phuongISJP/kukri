import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { SearchCheckboxComponent } from '../components';
import { CheckboxService } from '..';

@NgModule( {
    imports: [CommonModule, FormsModule],
    providers: [CheckboxService],
    declarations: [SearchCheckboxComponent],
    exports: [SearchCheckboxComponent]
})

export class SearchCheckboxModule { }