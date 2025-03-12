import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SmartLinkTagComponent } from "./smart-link-tag.component";
import { BaseModule } from "../../../shared/modules";
import { FormsModule } from "@angular/forms";


@NgModule( {
    imports: [
        BaseModule,
        CommonModule,
        FormsModule
    ],
    declarations: [SmartLinkTagComponent],
    exports: [SmartLinkTagComponent]
} )
export class SmartLinkTagModule {
}
