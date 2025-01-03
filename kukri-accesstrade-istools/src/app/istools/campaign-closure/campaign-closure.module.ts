import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CampaignClosureService } from 'src/app/shared/services/campaign-closure/campaign.closure.service';

import {
    AtPaginationModule,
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
import {NgxSkeletonLoaderModule} from 'ngx-skeleton-loader';
import { NgSelectModule } from "@ng-select/ng-select";
import {TooltipDirective} from "../../shared/directives/at-tooltip.directive";
@NgModule( {
    imports: [
        BaseModule,
        DateRangePickerModule,
        FormsModule,
        MultilineNumberValidatorModule,
        MultiSelectorModule,
        PipesModule,
        SingleAutocompleteModule,
        ValidatingActionModule,
        NgxSkeletonLoaderModule,
        NgSelectModule,
        AtPaginationModule
    ],
    providers: [CountryService, CampaignService, CampaignClosureService],
    declarations: [CampaignClosureComponent, TooltipDirective],
    entryComponents: [
        ValidatingActionComponent
    ],
    exports: [CampaignClosureComponent]
} )
export class CampaignClosureModule { }
