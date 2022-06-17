import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { MatDialogModule } from "@angular/material";
import { TranslateModule } from "@ngx-translate/core";
import { BaseModule, DateRangePickerModule, PipesModule } from "../../../shared/modules";
import { ValidatingActionComponent } from "./validating-action.component";

@NgModule( {
    imports: [BaseModule, CommonModule, PipesModule, MatDialogModule,TranslateModule.forRoot(), DateRangePickerModule, FormsModule ],
    declarations: [ValidatingActionComponent],
    exports: [ValidatingActionComponent]
})
export class ValidatingActionModule { }