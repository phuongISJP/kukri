import { NgModule } from "@angular/core";
import { BaseModule } from "./base.module";
import { LanguageSwitchComponent } from "../components/language-switch/language-switch.component";

@NgModule( {
    imports: [ BaseModule ],
    declarations: [ LanguageSwitchComponent ],
    exports: [ LanguageSwitchComponent ]
} )
export class LanguageSwitchModule {
}