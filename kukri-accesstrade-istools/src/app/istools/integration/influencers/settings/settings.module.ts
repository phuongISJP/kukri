import { NgModule } from "@angular/core";
import { SettingsComponent } from "./settings.component";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { BaseModule } from "../../../../shared/modules/base.module";
import {
    CampaignService,
    FieldMappingService,
    PermissionService
} from "../../../../shared/services/";

@NgModule( {
    providers: [
        CampaignService,
        FieldMappingService,
        PermissionService
    ],
    imports: [
        BaseModule,
        FormsModule
    ],
    declarations: [ SettingsComponent ],
    exports: [ SettingsComponent, RouterModule ]
} )

export class SettingsModule {
}