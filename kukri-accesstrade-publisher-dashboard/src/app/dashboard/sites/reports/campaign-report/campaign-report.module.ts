import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ng2GoogleChartsModule } from 'ng2-google-charts';
import { CampaignReportComponent } from './campaign-report.component';
import {
    SingleAutocompleteModule,
    BaseModule,
    DateRangePickerModule,
    SingleSelectorModule,
    AtPaginationModule
} from '../../../../shared/modules';
import {DirectivesModule} from "../../../../shared/modules/directives.module";
import {NgxLoadingModule} from "ngx-loading";
import { CommonModule } from "@angular/common";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        Ng2GoogleChartsModule,
        SingleAutocompleteModule,
        DateRangePickerModule,
        SingleSelectorModule,
        DirectivesModule,
        NgxLoadingModule,
        CommonModule,
        AtPaginationModule
    ],
    declarations: [CampaignReportComponent],
    exports: [CampaignReportComponent]
})

export class CampaignReportModule {
}
