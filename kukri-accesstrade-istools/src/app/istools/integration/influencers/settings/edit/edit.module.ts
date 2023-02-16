import { NgModule } from "@angular/core";
import { EditComponent } from "./edit.component";
import { BaseModule, PipesModule, NoSpaceModule, QuillEditorModule } from "../../../../../shared/modules/";
import { FormsModule } from "@angular/forms";
import { ExternalFileReaderService, SanitizeHtmlPipe } from "src/app/shared";

@NgModule( {
    providers: [
        SanitizeHtmlPipe,
        ExternalFileReaderService
    ],
    imports: [
        BaseModule,
        FormsModule,
        PipesModule,
        NoSpaceModule,
        QuillEditorModule
    ],
    declarations: [ EditComponent ],
    exports: [ EditComponent ]
} )
export class EditModule {
}