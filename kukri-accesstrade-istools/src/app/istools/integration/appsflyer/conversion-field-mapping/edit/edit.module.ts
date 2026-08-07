import { NgModule } from "@angular/core";
import { EditComponent } from "./edit.component";
import { BaseModule, PipesModule } from "../../../../../shared/modules/";
import { FormsModule } from "@angular/forms";
import { AlertModule } from "../../../../../shared/modules/alert.module";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        PipesModule,
        AlertModule
    ],
    declarations: [ EditComponent ],
    exports: [ EditComponent ]
} )
export class EditModule {
}