import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ng2GoogleChartsModule } from 'ng2-google-charts';
import { NgSelectModule } from '@ng-select/ng-select';
import {
    AtPaginationModule,
    BaseModule,
    DirectivesModule,
    MaxLinesValidatorModule,
    MultilineNumberValidatorModule,
    MultiSelectorModule,
    PipesModule,
    SingleAutocompleteModule
} from '../../../shared';
import { CampaignReportComponent } from './campaign-report.component';

@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        Ng2GoogleChartsModule,
        SingleAutocompleteModule,
        MultiSelectorModule,
        PipesModule,
        MultilineNumberValidatorModule,
        NgSelectModule,
        AtPaginationModule,
        DirectivesModule,
        MaxLinesValidatorModule
    ],
    declarations: [ CampaignReportComponent ],
    exports: [CampaignReportComponent]
})

export class CampaignReportModule { }
