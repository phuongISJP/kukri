import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DetailsComponent } from "./details.component";
import { BaseModule } from "../../../shared/modules/base.module";
import { FormsModule } from "@angular/forms";
import { WorldCityDetailsService } from "../../../shared/services/";

@NgModule( {
    declarations: [DetailsComponent],
    exports: [DetailsComponent],
    imports: [
        CommonModule,
        BaseModule,
        FormsModule
    ],
    providers: [WorldCityDetailsService]
} )
export class DetailsModule {
}
