import {NgModule} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {BrowserModule} from '@angular/platform-browser';
import {RouterModule} from '@angular/router';
import {NgSelectModule} from '@ng-select/ng-select';
import {NgxLoadingModule} from 'ngx-loading';
import {TranslateModule} from '@ngx-translate/core';
import {ConversionReportComponent} from './conversion-report.component';
import {
    AtPaginationModule,
    BaseModule,
    CampaignsSearchModule,
    CustomPaginationModule,
    DateRangePickerModule,
    DirectivesModule,
    FilterTabsModule,
    ItemTagsModule,
    MultiSelectorModule,
    PipesModule,
    SaveFilterModalModule,
    SingleAutocompleteModule,
    SingleSelectorModule,
} from '../../../../shared/modules';
import {ThousandsSeparatorPipe, FilterPreferencesService} from '../../../../shared';
import {ConversionDetailsComponent} from './conversion-details/conversion-details.component';
import {CampaignConversionComponent} from './campaign-conversion/campaign-conversion.component';
import {CampaignSummaryModule} from './campaign-summary/campaign-summary.module';
import {ConversionReportSearchModule} from '../../../../shared/modules/conversion-report-search.module';
import {MatCheckboxModule} from "@angular/material/checkbox";
import {MatDialogModule} from "@angular/material/dialog";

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
        CustomPaginationModule,
        DirectivesModule,
        CampaignsSearchModule,
        ConversionReportSearchModule,
        FilterTabsModule,
        ItemTagsModule,
        SaveFilterModalModule,
        TranslateModule.forRoot(),
    ],
    declarations: [ConversionReportComponent, ConversionDetailsComponent, CampaignConversionComponent],
    exports: [ConversionReportComponent],
    providers: [ThousandsSeparatorPipe, FilterPreferencesService]
})

export class ConversionReportModule {
}
