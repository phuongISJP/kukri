import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { TranslateModule } from "@ngx-translate/core";
import { PipesModule } from "../../../shared/modules";
import { InvoiceDetailsComponent } from "./invoice-details.component";
import { MatDialogModule } from "@angular/material/dialog";

@NgModule( {
    imports: [CommonModule, PipesModule, MatDialogModule,TranslateModule.forRoot() ],
    declarations: [InvoiceDetailsComponent],
    exports: [InvoiceDetailsComponent]
})
export class InvoiceDetailsModule { }
