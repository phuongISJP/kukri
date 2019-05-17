import { NgModule } from "@angular/core";
import { BaseModule } from "./base.module";
import { LangSwitchComponent } from "../components/language-switch/language-switch.component";

@NgModule( {
    imports: [ BaseModule ],
    declarations: [ LangSwitchComponent ],
    exports: [ LangSwitchComponent ]
} )
export class LangSwitchModule {
}