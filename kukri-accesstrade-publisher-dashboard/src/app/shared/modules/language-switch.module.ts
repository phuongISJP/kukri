import { NgModule } from "@angular/core";
import { BaseModule } from "./base.module";
import { LanguageSwitchComponent } from "../components/language-switch/language-switch.component";
import {NgbDropdownModule} from "@ng-bootstrap/ng-bootstrap";
import {MatRadioModule} from "@angular/material/radio";

@NgModule( {
    imports: [BaseModule, NgbDropdownModule, MatRadioModule],
    declarations: [ LanguageSwitchComponent ],
    exports: [ LanguageSwitchComponent ]
} )
export class LanguageSwitchModule {
}