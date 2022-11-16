import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseModule, MultiSelectorModule } from '../../../../shared/modules';

import { EditTabComponent } from "./edit-tab.component";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        MultiSelectorModule
    ],
    declarations: [EditTabComponent],
    exports: [EditTabComponent]
} )

export class EditTabModule { }
