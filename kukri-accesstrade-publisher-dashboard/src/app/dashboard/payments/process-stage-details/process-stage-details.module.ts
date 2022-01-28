import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { MatDialogModule } from "@angular/material";
import { TranslateModule } from "@ngx-translate/core";
import { PipesModule } from "../../../shared/modules";
import { ProcessStageComponent } from "./process-stage-details.component";

@NgModule( {
    imports: [CommonModule, PipesModule, MatDialogModule,TranslateModule.forRoot() ],
    declarations: [ProcessStageComponent],
    exports: [ProcessStageComponent]
})
export class ProcessStageDetailsModule { }