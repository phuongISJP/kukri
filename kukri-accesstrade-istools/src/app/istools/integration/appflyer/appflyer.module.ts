import { NgModule } from "@angular/core";
import { AppflyerComponent } from "./appflyer.component";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { ConversionFieldMappingModule } from "./conversion-field-mapping/conversion-field-mapping.module";

@NgModule( {
    providers: [],
    imports: [
        RouterModule,
        CommonModule,
        ConversionFieldMappingModule
    ],
    declarations: [ AppflyerComponent ],
    exports: [ AppflyerComponent ]
} )

export class AppflyerModule {
}