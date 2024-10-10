import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ConversionReportComponent } from './conversion-report.component';
import {
    SingleAutocompleteModule,
    BaseModule,
    DateRangePickerModule,
    PipesModule,
    SingleSelectorModule,
    MultiSelectorModule,
    AtPaginationModule
} from '../../../../shared/modules';
import { ThousandsSeparatorPipe } from '../../../../shared/pipes';
import { MatCheckboxModule, MatDialogModule } from '@angular/material';
import { ConversionDetailsComponent } from './conversion-details/conversion-details.component';
import { NgSelectModule } from "@ng-select/ng-select";
import { CampaignConversionComponent } from './campaign-conversion/campaign-conversion.component';
import { RouterModule } from '@angular/router';
import { CampaignSummaryModule } from './campaign-summary/campaign-summary.module';
import { BrowserModule } from '@angular/platform-browser';
import { NgxLoadingModule } from 'ngx-loading';
import { DirectivesModule } from '../../../../shared/modules/directives.module';
import {TranslateModule} from "@ngx-translate/core";

@NgModule({
    imports: [
        BaseModule,
        DateRangePickerModule,
        SingleAutocompleteModule,
        FormsModule,
        PipesModule,
        SingleSelectorModule,
        MultiSelectorModule,
        MatCheckboxModule,
        MatDialogModule,
        NgSelectModule,
        RouterModule,
        CampaignSummaryModule,
        BrowserModule,
        NgxLoadingModule,
        AtPaginationModule,
        DirectivesModule,
        TranslateModule
    ],
    entryComponents: [ConversionDetailsComponent],
    declarations: [ConversionReportComponent, ConversionDetailsComponent, CampaignConversionComponent],
    exports: [ConversionReportComponent],
    providers: [ThousandsSeparatorPipe]
})

export class ConversionReportModule {
}
