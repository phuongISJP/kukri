import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SmartLinkTagComponent } from "./smart-link-tag.component";
import { BaseModule } from "../../../shared/modules/base.module";
import { FormsModule } from "@angular/forms";
import { ClipModule } from "ng2-clip";


@NgModule( {
    imports: [
        BaseModule,
        ClipModule,
        CommonModule,
        FormsModule
    ],
    declarations: [SmartLinkTagComponent],
    exports: [SmartLinkTagComponent]
} )
export class SmartLinkTagModule {
}
