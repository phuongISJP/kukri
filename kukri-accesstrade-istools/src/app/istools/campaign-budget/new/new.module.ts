import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewComponent } from './new.component';
import {
    BaseModule,
    DateRangePickerModule,
    SingleSelectorModule
} from "../../../shared/modules";
import { FormsModule } from "@angular/forms";

@NgModule( {
    declarations: [NewComponent],
    exports: [NewComponent],
    imports: [
        CommonModule,
        BaseModule,
        FormsModule,
        DateRangePickerModule,
        SingleSelectorModule
    ]
} )
export class NewModule {
}
