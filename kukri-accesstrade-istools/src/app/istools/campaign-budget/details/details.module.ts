import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DetailsComponent } from "./details.component";
import { BaseModule, PipesModule } from "../../../shared/modules";
import { FormsModule } from "@angular/forms";

@NgModule( {
    declarations: [DetailsComponent],
    exports: [DetailsComponent],
    imports: [
        CommonModule,
        BaseModule,
        FormsModule,
        PipesModule
    ]
} )
export class DetailsModule {
}
