import { NgModule } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTabsModule } from "@angular/material";
import { TranslateModule } from "@ngx-translate/core";;
import { CustomCreativeFormComponent } from "../components";
import { SingleSelectorModule } from "./single-selector.module";
import { AcceptedUrlFormatModule } from "./accepted-url-format.module";
import { AlertModule } from "./alert.module";
import { SingleAutocompleteModule } from "./single-autocomplete.module";
import { BaseModule } from "./base.module";
import { CustomFormsModule } from "ng2-validation";
import { YourCustomListModule } from "./your-custom-list.module";
import { NgxLoadingModule } from "ngx-loading";
import {DirectivesModule} from "./directives.module";

@NgModule( {
    imports: [
        BaseModule,
        CommonModule,
        FormsModule,
        CustomFormsModule,
        MatTabsModule,
        TranslateModule.forRoot(),
        SingleSelectorModule,
        AcceptedUrlFormatModule,
        AlertModule,
        SingleAutocompleteModule,
        YourCustomListModule,
        NgxLoadingModule,
        DirectivesModule,
    ],
    declarations: [ CustomCreativeFormComponent ],
    exports: [ CustomCreativeFormComponent ],
} )
export class CustomCreativeFormModule {
}
