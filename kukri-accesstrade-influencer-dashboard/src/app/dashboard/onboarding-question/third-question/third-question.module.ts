import { NgModule } from "@angular/core";
import { BaseModule} from "src/app/shared/modules";
import { ThirdQuestionComponent } from "..";

@NgModule({
    declarations: [ThirdQuestionComponent],
    exports: [ThirdQuestionComponent],
    imports: [
        BaseModule
    ]
})
export class ThirdQuestionModule {
}