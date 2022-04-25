import { NgModule } from "@angular/core";
import { BaseModule} from "src/app/shared/modules";
import { FirstQuestionComponent } from "..";

@NgModule({
    declarations: [FirstQuestionComponent],
    exports: [FirstQuestionComponent],
    imports: [
        BaseModule
    ]
})
export class FirstQuestionModule {
}