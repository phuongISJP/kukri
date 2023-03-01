import { NgModule } from "@angular/core";
import { NewComponent } from "./new.component";
import { FormsModule } from "@angular/forms";
import { BaseModule, PipesModule, NoSpaceModule, QuillEditorModule } from "../../../../../shared/modules/";
import { KeyValuePipe } from "../../../../../shared/pipes/common/key-value.pipe";
import { ExternalFileReaderService, SanitizeHtmlPipe } from "src/app/shared";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        PipesModule,
        NoSpaceModule,
        QuillEditorModule
    ],
    declarations: [ NewComponent ],
    providers: [KeyValuePipe, SanitizeHtmlPipe,
        ExternalFileReaderService],
    exports: [ NewComponent ]
} )

export class NewModule {
}