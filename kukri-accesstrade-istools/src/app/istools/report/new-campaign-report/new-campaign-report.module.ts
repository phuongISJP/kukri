import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ng2GoogleChartsModule } from 'ng2-google-charts';
import { SingleAutocompleteModule, BaseModule, DateRangePickerModule, MultiSelectorModule, PipesModule, MultilineNumberValidatorModule } from '../../../shared/modules';
import { NewCampaignReportComponent } from './new-campaign-report.component';
import { NgSelectModule } from "@ng-select/ng-select";
@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        Ng2GoogleChartsModule,
        SingleAutocompleteModule,
        DateRangePickerModule,
        MultiSelectorModule,
        PipesModule,
        MultilineNumberValidatorModule,
        NgSelectModule
    ],
    declarations: [ NewCampaignReportComponent ],
    exports: [NewCampaignReportComponent]
})

export class NewCampaignReportModule { }