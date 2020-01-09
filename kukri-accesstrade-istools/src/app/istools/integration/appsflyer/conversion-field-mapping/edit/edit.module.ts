import { NgModule } from "@angular/core";
import { EditComponent } from "./edit.component";
import { BaseModule, PipesModule } from "../../../../../shared/modules/";
import { FormsModule } from "@angular/forms";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        PipesModule
    ],
    declarations: [ EditComponent ],
    exports: [ EditComponent ]
} )
export class EditModule {
}