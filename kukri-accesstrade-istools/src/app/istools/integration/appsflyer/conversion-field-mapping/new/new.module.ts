import { NgModule } from "@angular/core";
import { NewComponent } from "./new.component";
import { FormsModule } from "@angular/forms";
import { BaseModule } from "../../../../../shared/modules/base.module";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule
    ],
    declarations: [ NewComponent ],
    exports: [ NewComponent ]
} )

export class NewModule {
}