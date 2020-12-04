import { NgModule } from "@angular/core";
import { InfluencersComponent } from "./influencers.component";
import { SettingsModule } from "./settings/settings.module";
import { DetailModule, EditModule, NewModule } from "./settings/";
import { BaseModule } from "../../../shared/modules/base.module";

@NgModule( {
    imports: [
        BaseModule,
        SettingsModule,
        DetailModule,
        NewModule,
        EditModule
    ],
    declarations: [ InfluencersComponent ],
    exports: [ InfluencersComponent ]
} )

export class InfluencersModule {
}