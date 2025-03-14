import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { TranslateModule } from "@ngx-translate/core";
import { PipesModule } from "../../../shared/modules";
import { ProcessStageComponent } from "./process-stage-details.component";
import {MatTabsModule} from "@angular/material/tabs";
import { MatDialogModule } from "@angular/material/dialog";

@NgModule( {
    imports: [CommonModule, PipesModule, MatDialogModule, TranslateModule.forRoot(), MatTabsModule, MatDialogModule],
    declarations: [ProcessStageComponent],
    exports: [ProcessStageComponent]
})
export class ProcessStageDetailsModule { }
