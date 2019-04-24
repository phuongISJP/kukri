import { NgModule } from "@angular/core";
import { AppsflyerComponent } from "./appsflyer.component";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { ConversionFieldMappingModule } from "./conversion-field-mapping/conversion-field-mapping.module";
import { EditModule, NewModule, DetailModule } from "./conversion-field-mapping/";
import { BaseModule } from "../../../shared/modules/base.module";

@NgModule( {
    providers: [],
    imports: [
        BaseModule,
        ConversionFieldMappingModule,
        DetailModule,
        NewModule,
        EditModule
    ],
    declarations: [ AppsflyerComponent ],
    exports: [ AppsflyerComponent ]
} )

export class AppsflyerModule {
}