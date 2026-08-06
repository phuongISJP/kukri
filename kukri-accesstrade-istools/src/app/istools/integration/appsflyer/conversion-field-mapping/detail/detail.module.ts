import { NgModule } from "@angular/core";
import { DetailComponent } from "./detail.component";
import { FormsModule } from "@angular/forms";
import { BaseModule, PipesModule } from "../../../../../shared/modules/";
import { AlertModule } from "../../../../../shared/modules/alert.module";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        PipesModule,
        AlertModule
    ],
    declarations: [ DetailComponent ],
    exports: [ DetailComponent ]
} )

export class DetailModule {
}