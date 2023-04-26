import { NgModule } from "@angular/core";
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { MatTabsModule } from "@angular/material";
import { TranslateModule } from "@ngx-translate/core";;
import { AdvanceCustomCreativeComponent } from "../components";
import { SingleSelectorModule } from "./single-selector.module";
import { AcceptedUrlFormatModule } from "./accepted-url-format.module";
import { AlertModule } from "./alert.module";
import { SingleAutocompleteModule } from "./single-autocomplete.module";

@NgModule( {
    imports: [
        CommonModule,
        FormsModule,
        MatTabsModule,
        TranslateModule.forRoot(),
        SingleSelectorModule,
        AcceptedUrlFormatModule,
        AlertModule,
        SingleAutocompleteModule
    ],
    declarations: [ AdvanceCustomCreativeComponent ],
    exports: [ AdvanceCustomCreativeComponent ],
} )
export class AdvanceCustomCreativeModule {
}