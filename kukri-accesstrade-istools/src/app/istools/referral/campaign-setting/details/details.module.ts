import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DetailsComponent } from './details.component';
import { BaseModule } from "../../../../shared/modules/base.module";
import { FormsModule } from "@angular/forms";

@NgModule( {
    declarations: [DetailsComponent],
    imports: [
        CommonModule,
        FormsModule,
        BaseModule
    ],
    exports: [DetailsComponent]
} )
export class DetailsModule {
}
