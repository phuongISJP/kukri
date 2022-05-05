import { NgModule } from "@angular/core";
import { BaseModule} from "src/app/shared/modules";
import { AddMoreAccountComponent } from "./add-more-account.component";

@NgModule({
    declarations: [AddMoreAccountComponent],
    exports: [AddMoreAccountComponent],
    imports: [
        BaseModule
    ]
})
export class AddMoreAccountModule {
}