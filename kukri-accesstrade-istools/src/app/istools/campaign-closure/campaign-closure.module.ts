import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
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
@NgModule( {
    imports: [
        BaseModule,
        DateRangePickerModule,
        FormsModule,
        MultilineNumberValidatorModule,
        MultiSelectorModule,
        SingleAutocompleteModule,
        PipesModule],
    providers: [CountryService, CampaignService],
    declarations: [CampaignClosureComponent],
    exports: [CampaignClosureComponent]
} )
export class CampaignClosureModule { }