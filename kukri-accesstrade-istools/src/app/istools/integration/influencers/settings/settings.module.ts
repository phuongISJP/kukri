import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { BaseModule } from "../../../../shared/modules/base.module";
import {
    CampaignService,
    CreativeService, FieldMappingService,
    PermissionService,
    ProductFeedSynchronizationService
} from "../../../../shared/services/";
import { SettingsComponent } from "./settings.component";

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
        FormsModule,
    ],
    declarations: [ SettingsComponent ],
    exports: [ SettingsComponent, RouterModule ]
} )

export class SettingsModule {
}