import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from "@angular/forms";
import { BaseModule } from "../../../shared/modules/base.module";
import { EditComponent } from "./edit.component";


@NgModule( {
    declarations: [EditComponent],
    exports: [EditComponent],
    imports: [
        CommonModule,
        BaseModule,
        FormsModule
    ]
} )
export class EditModule {
}
