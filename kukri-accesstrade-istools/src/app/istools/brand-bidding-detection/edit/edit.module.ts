import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from "@angular/forms";
import { BaseModule } from "../../../shared/modules/base.module";
import { MultiSelectorModule } from '../../../shared/modules';
import { EditComponent } from "./edit.component";

@NgModule( {
    declarations: [EditComponent],
    exports: [EditComponent],
    imports: [
        BaseModule,
        CommonModule,
        FormsModule,
        MultiSelectorModule
    ]
} )
export class EditModule {
}
