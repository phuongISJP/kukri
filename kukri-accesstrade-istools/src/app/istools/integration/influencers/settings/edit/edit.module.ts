import { NgModule } from "@angular/core";
import { EditComponent } from "./edit.component";
import { BaseModule, PipesModule, NoSpaceModule } from "../../../../../shared/modules/";
import { FormsModule } from "@angular/forms";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        PipesModule,
        NoSpaceModule
    ],
    declarations: [ EditComponent ],
    exports: [ EditComponent ]
} )
export class EditModule {
}