import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CampaignClosureService } from 'src/app/shared/services/campaign-closure/campaign.closure.service';

import {
    BaseModule,
    DateRangePickerModule,
    MultilineNumberValidatorModule,
    MultiSelectorModule,
    PipesModule,
    SingleAutocompleteModule
} from '../../shared/modules';
import {
    CampaignService,
    CountryService
} from '../../shared/services';
import { CampaignClosureComponent } from './campaign-closure.component';
import { ValidatingActionComponent } from './validating-action/validating-action.component';
import { ValidatingActionModule } from './validating-action/validating-action.module';
@NgModule( {
    imports: [
        BaseModule,
        DateRangePickerModule,
        FormsModule,
        MultilineNumberValidatorModule,
        MultiSelectorModule,
        SingleAutocompleteModule,
        PipesModule,
        ValidatingActionModule],
    providers: [CountryService, CampaignService, CampaignClosureService],
    declarations: [CampaignClosureComponent],
    entryComponents: [
        ValidatingActionComponent
    ],
    exports: [CampaignClosureComponent]
} )
export class CampaignClosureModule { }