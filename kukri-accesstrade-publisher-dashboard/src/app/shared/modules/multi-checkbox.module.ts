import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MultiCheckboxComponent } from '../components';

@NgModule( {
    imports: [CommonModule],
    declarations: [MultiCheckboxComponent],
    exports: [MultiCheckboxComponent]
})

export class MultiCheckboxModule { }