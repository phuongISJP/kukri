import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from "@angular/router";
import {
    BaseModule,
    MultilineNumberValidatorModule,
    MultiSelectorModule,
    SingleAutocompleteModule
} from '../../../shared/modules';
import { CampaignService, CreativeService } from '../../../shared/services';
import { RulesSettingComponent } from './rules-setting.component';
@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        MultilineNumberValidatorModule,
        MultiSelectorModule,
        SingleAutocompleteModule],
    providers: [CampaignService, CreativeService],
    declarations: [RulesSettingComponent],
    exports: [RulesSettingComponent, RouterModule]
})
export class RulesSettingModule { }