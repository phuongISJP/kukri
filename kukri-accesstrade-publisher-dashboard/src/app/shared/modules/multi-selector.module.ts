import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MultiSelectorComponent } from '../components';

@NgModule( {
    imports: [CommonModule],
    declarations: [MultiSelectorComponent],
    exports: [MultiSelectorComponent]
})

export class MultiSelectorModule { }
