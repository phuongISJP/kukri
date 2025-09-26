import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';
import {FormsModule} from '@angular/forms';

import {NgxLoadingModule} from 'ngx-loading';

import {
    AtPaginationModule,
    BaseModule,
    ConfirmDialogDialogModule,
    CustomPaginationModule,
    PipesModule,
    SingleSelectorModule
} from 'src/app/shared/modules';
import {CampaignSummaryComponent} from './campaign-summary.component';
import {DirectivesModule} from '../../../../../shared/modules';
import {MatCheckboxModule} from "@angular/material/checkbox";
import {MatProgressBarModule} from "@angular/material/progress-bar";

@NgModule({
  declarations: [ CampaignSummaryComponent ],
  exports: [ CampaignSummaryComponent ],
  imports: [
    BaseModule,
    FormsModule,
    BrowserModule,
    MatCheckboxModule,
    SingleSelectorModule,
    PipesModule,
    NgxLoadingModule,
    AtPaginationModule,
    CustomPaginationModule,
    DirectivesModule,
    ConfirmDialogDialogModule,
    MatProgressBarModule,
  ]
})
export class CampaignSummaryModule {
}
