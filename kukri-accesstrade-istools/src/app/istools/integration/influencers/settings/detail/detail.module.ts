import { NgModule } from "@angular/core";
import { DetailComponent } from "./detail.component";
import { FormsModule } from "@angular/forms";
import { BaseModule, PipesModule } from "../../../../../shared/modules/";
import { ExternalFileReaderService, SanitizeHtmlPipe } from "src/app/shared";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        PipesModule
    ],
    providers: [
        SanitizeHtmlPipe,
        ExternalFileReaderService
    ],
    declarations: [ DetailComponent ],
    exports: [ DetailComponent ]
} )

export class DetailModule {
}