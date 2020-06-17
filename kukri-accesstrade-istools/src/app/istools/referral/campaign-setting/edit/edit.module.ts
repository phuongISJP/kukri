import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EditComponent } from './edit.component';
import { BaseModule } from "../../../../shared/modules/base.module";
import { FormsModule } from "@angular/forms";

@NgModule( {
    declarations: [EditComponent],
    imports: [
        CommonModule,
        FormsModule,
        BaseModule
    ],
    exports: [EditComponent]
} )
export class EditModule {
}
