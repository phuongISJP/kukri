
import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TutorialTooltipComponent } from "../components/";
import { TranslateModule } from "@ngx-translate/core";

@NgModule( {
    imports: [
              CommonModule,
              TranslateModule.forRoot()
              ],
    declarations: [TutorialTooltipComponent],
    exports: [TutorialTooltipComponent]
} )

export class TutorialTooltipModule {

}