import { NgModule } from "@angular/core";
import { BaseModule } from "./base.module";
import { LangSwitchComponent } from "../components/lang-switch/lang-switch.component";

@NgModule( {
    imports: [ BaseModule ],
    declarations: [ LangSwitchComponent ],
    exports: [ LangSwitchComponent ]
} )
export class LangSwitchModule {
}