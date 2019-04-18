import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { AppflyerModule } from "./appflyer/appflyer.module";
import { IntegrationComponent } from "./integration.component";

@NgModule( {
    providers: [],
    imports: [
        RouterModule,
        CommonModule,
        AppflyerModule,
    ],
    declarations: [ IntegrationComponent ],
    exports: [ IntegrationComponent ]
} )

export class IntegrationModule {
}
