import { NgModule } from "@angular/core";
import { ConversionFieldMappingComponent } from "./conversion-field-mapping.component";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";

@NgModule( {
    providers: [],
    imports: [
        RouterModule,
        CommonModule
    ],
    declarations: [ ConversionFieldMappingComponent ],
    exports: [ ConversionFieldMappingComponent ]
} )

export class ConversionFieldMappingModule {
}