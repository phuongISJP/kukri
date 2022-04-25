import { NgModule } from "@angular/core";
import { BaseModule} from "src/app/shared/modules";
import { SecondQuestionComponent } from "..";

@NgModule({
    declarations: [SecondQuestionComponent],
    exports: [SecondQuestionComponent],
    imports: [
        BaseModule
    ]
})
export class SecondQuestionModule {
}