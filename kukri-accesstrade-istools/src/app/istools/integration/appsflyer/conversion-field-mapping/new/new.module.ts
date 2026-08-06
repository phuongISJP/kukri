import { NgModule } from "@angular/core";
import { NewComponent } from "./new.component";
import { FormsModule } from "@angular/forms";
import { AlertModule } from "../../../../../shared/modules/alert.module";
import { BaseModule, PipesModule } from "../../../../../shared/modules/";
import { KeyValuePipe } from "../../../../../shared/pipes/common/key-value.pipe";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        PipesModule,
        AlertModule
    ],
    declarations: [ NewComponent ],
    providers: [KeyValuePipe],
    exports: [ NewComponent ]
} )

export class NewModule {
}