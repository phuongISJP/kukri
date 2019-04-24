import { NgModule } from "@angular/core";
import { ConversionFieldMappingComponent } from "./conversion-field-mapping.component";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { BaseModule } from "../../../../shared/modules/base.module";

@NgModule( {
    providers: [],
    imports: [
        BaseModule,
        FormsModule
    ],
    declarations: [ ConversionFieldMappingComponent ],
    exports: [ ConversionFieldMappingComponent, RouterModule ]
} )

export class ConversionFieldMappingModule {
}