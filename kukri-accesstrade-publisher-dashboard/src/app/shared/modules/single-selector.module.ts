import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SingleSelectorComponent } from '../components';

@NgModule( {
    imports: [CommonModule],
    declarations: [SingleSelectorComponent],
    exports: [SingleSelectorComponent]
})

export class SingleSelectorModule { }