import { NgModule } from "@angular/core";
import { EditComponent } from "./edit.component";
import { BaseModule } from "../../../../../shared/modules/base.module";
import { FormsModule } from "@angular/forms";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule
    ],
    declarations: [ EditComponent ],
    exports: [ EditComponent ]
} )
export class EditModule {
}