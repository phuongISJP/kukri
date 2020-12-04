import { NgModule } from "@angular/core";
import { DetailComponent } from "./detail.component";
import { FormsModule } from "@angular/forms";
import { BaseModule, PipesModule } from "../../../../../shared/modules/";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        PipesModule
    ],
    declarations: [ DetailComponent ],
    exports: [ DetailComponent ]
} )

export class DetailModule {
}