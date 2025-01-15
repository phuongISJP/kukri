import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCheckboxModule, MatDialogModule } from '@angular/material';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';

import { NgSelectModule } from '@ng-select/ng-select';
import { NgxLoadingModule } from 'ngx-loading';
import { TranslateModule } from '@ngx-translate/core';

import { ConversionReportComponent } from './conversion-report.component';
import {
  AtPaginationModule,
  BaseModule,
  CampaignsSearchModule,
  DateRangePickerModule, ItemTagsModule,
  MultiSelectorModule,
  PipesModule,
  SingleAutocompleteModule,
  SingleSelectorModule,
} from '../../../../shared/modules';
import { ThousandsSeparatorPipe } from '../../../../shared';
import { ConversionDetailsComponent } from './conversion-details/conversion-details.component';
import { CampaignConversionComponent } from './campaign-conversion/campaign-conversion.component';
import { CampaignSummaryModule } from './campaign-summary/campaign-summary.module';
import { DirectivesModule } from '../../../../shared/modules/directives.module';
import { ConversionReportSearchModule } from '../../../../shared/modules/conversion-report-search.module';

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
    CampaignsSearchModule,
    ConversionReportSearchModule,
    ItemTagsModule,
    TranslateModule,
  ],
  entryComponents: [ ConversionDetailsComponent ],
  declarations: [ ConversionReportComponent, ConversionDetailsComponent, CampaignConversionComponent ],
  exports: [ ConversionReportComponent ],
  providers: [ ThousandsSeparatorPipe ]
})

export class ConversionReportModule {
}
