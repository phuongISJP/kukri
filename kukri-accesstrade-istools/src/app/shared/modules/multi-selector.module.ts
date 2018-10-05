import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MultiSelectorComponent } from '../components';

@NgModule( {
    imports: [CommonModule, FormsModule],
    declarations: [MultiSelectorComponent],
    exports: [MultiSelectorComponent]
})

export class MultiSelectorModule { }