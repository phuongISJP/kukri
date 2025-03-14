import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    CampaignClosureService
} from 'src/app/shared/services/campaign-closure/campaign.closure.service';

import {
    AtPaginationModule,
    BaseModule,
    CampaignService,
    CountryService,
    DirectivesModule,
    MaxLinesValidatorModule,
    MultilineNumberValidatorModule,
    MultiSelectorModule,
    PipesModule,
    SingleAutocompleteModule
} from '../../shared';
import { CampaignClosureComponent } from './campaign-closure.component';
import { ValidatingActionModule } from './validating-action/validating-action.module';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';
import { NgSelectModule } from '@ng-select/ng-select';
import { TooltipDirective } from '../../shared/directives/at-tooltip.directive';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        MultilineNumberValidatorModule,
        MultiSelectorModule,
        PipesModule,
        SingleAutocompleteModule,
        ValidatingActionModule,
        NgxSkeletonLoaderModule,
        NgSelectModule,
        AtPaginationModule,
        DirectivesModule,
        MaxLinesValidatorModule
    ],
    providers: [CountryService, CampaignService, CampaignClosureService],
    declarations: [CampaignClosureComponent, TooltipDirective],
    exports: [CampaignClosureComponent]
} )
export class CampaignClosureModule { }
