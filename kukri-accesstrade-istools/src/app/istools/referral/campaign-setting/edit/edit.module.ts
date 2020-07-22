import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EditComponent } from './edit.component';
import { BaseModule, SingleSelectorModule } from "../../../../shared/modules";
import { FormsModule } from "@angular/forms";

@NgModule( {
    declarations: [EditComponent],
    imports: [
        CommonModule,
        FormsModule,
        BaseModule,
        SingleSelectorModule
    ],
    exports: [EditComponent]
} )
export class EditModule {
}
