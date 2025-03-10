import {NgModule} from "@angular/core";
import {BasePropertyComponent} from "./base-property.component";
import {CommonModule} from "@angular/common";
import {TranslateModule} from "@ngx-translate/core";
import {RouterModule} from "@angular/router";
import {LoaderModule} from "../../../../shared/modules";

@NgModule({
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        RouterModule,
        LoaderModule
    ],
    declarations: [BasePropertyComponent],
    exports: [BasePropertyComponent]
})

export class BasePropertyModule {
}
