import { NgModule } from "@angular/core";
import { NewComponent } from "./new.component";
import { FormsModule } from "@angular/forms";
import { BaseModule, PipesModule } from "../../../../../shared/modules/";
import { KeyValuePipe } from "../../../../../shared/pipes/common/key-value.pipe";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        PipesModule
    ],
    declarations: [ NewComponent ],
    providers: [KeyValuePipe],
    exports: [ NewComponent ]
} )

export class NewModule {
}