import { NgModule } from "@angular/core";
import { DetailComponent } from "./detail.component";
import { FormsModule } from "@angular/forms";
import { BaseModule } from "../../../../../shared/modules/base.module";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
    ],
    declarations: [ DetailComponent ],
    exports: [ DetailComponent ]
} )

export class DetailModule {
}