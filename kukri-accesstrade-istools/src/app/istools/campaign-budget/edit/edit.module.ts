import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from "@angular/forms";
import {
    BaseModule,
    DateRangePickerModule,
    SingleSelectorModule
} from "../../../shared/modules";
import { EditComponent } from "./edit.component";

@NgModule( {
    declarations: [ EditComponent ],
    exports: [ EditComponent ],
    imports: [
        CommonModule,
        BaseModule,
        FormsModule,
        DateRangePickerModule,
        SingleSelectorModule
    ]
} )
export class EditModule {
}
