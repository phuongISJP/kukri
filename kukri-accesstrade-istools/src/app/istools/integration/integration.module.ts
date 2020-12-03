import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { AppsflyerModule } from "./appsflyer/appsflyer.module";
import { InfluencersModule } from "./influencers/influencers.module";
import { IntegrationComponent } from "./integration.component";
import { FormsModule } from "@angular/forms";

@NgModule( {
    providers: [],
    imports: [
        RouterModule,
        FormsModule,
        CommonModule,
        AppsflyerModule,
        InfluencersModule,
    ],
    declarations: [ IntegrationComponent ],
    exports: [ IntegrationComponent, RouterModule ]
} )

export class IntegrationModule {
}
