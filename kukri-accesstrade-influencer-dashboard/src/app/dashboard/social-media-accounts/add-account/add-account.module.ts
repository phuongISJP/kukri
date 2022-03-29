import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { BaseModule, MultiCheckboxModule } from "src/app/shared/modules";
import { AlertModule } from "src/app/shared/modules/alert.module";
import { AddAccountComponent } from "./add-account.component";

@NgModule({
    imports: [BaseModule,
        FormsModule,
        AlertModule,
        MultiCheckboxModule
    ],
    declarations: [AddAccountComponent],
    exports: [AddAccountComponent]
})
export class AddAccountModule {

}