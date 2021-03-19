import { NgModule } from "@angular/core";
import { SettingsComponent } from "./settings.component";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { BaseModule } from "../../../../shared/modules/base.module";
import {
    CampaignService,
    CreativeService,
    FieldMappingService,
    PermissionService,
    ProductFeedSynchronizationService
} from "../../../../shared/services/";

@NgModule( {
    providers: [
        CampaignService,
        CreativeService,
        FieldMappingService,
        PermissionService,
        ProductFeedSynchronizationService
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