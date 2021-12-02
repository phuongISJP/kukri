import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseModule, DateRangePickerModule } from "../../../shared/modules";
import { ListComponent } from "./list.component";
import { FormsModule } from "@angular/forms";

@NgModule( {
    declarations: [ ListComponent ],
    exports: [ ListComponent ],
    imports: [
        BaseModule,
        CommonModule,
        DateRangePickerModule,
        FormsModule
    ]
} )
export class ListModule {
}
