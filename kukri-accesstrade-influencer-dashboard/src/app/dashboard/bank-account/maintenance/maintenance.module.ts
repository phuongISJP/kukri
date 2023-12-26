import {NgModule} from "@angular/core";
import {MaintenanceComponent} from "./maintenance.component";
import {TranslateModule} from "@ngx-translate/core";

@NgModule({
    declarations: [MaintenanceComponent],
    imports: [
        TranslateModule
    ],
    exports: [MaintenanceComponent]
})
export class MaintenanceModule {
}