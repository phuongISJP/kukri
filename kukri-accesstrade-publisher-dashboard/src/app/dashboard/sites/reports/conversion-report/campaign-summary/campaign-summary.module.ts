import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';

import { NgxLoadingModule } from 'ngx-loading';

import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatProgressBarModule } from "@angular/material/progress-bar";
import {
  AtPaginationModule,
  BaseModule,
  ConfirmDialogDialogModule,
  CustomPaginationModule,
  DirectivesModule,
  PipesModule,
  SingleSelectorModule
} from '../../../../../shared/modules';
import { CampaignSummaryComponent } from './campaign-summary.component';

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
