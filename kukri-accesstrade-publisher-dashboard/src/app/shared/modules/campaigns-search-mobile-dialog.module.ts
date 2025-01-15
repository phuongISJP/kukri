import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule, MatInputModule } from '@angular/material';

import { TranslateModule } from '@ngx-translate/core';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';

import { CampaignsSearchMobileDialogComponent } from '../components';
import { SearchCheckboxMobileDialogModule } from './search-checkbox-mobile-dialog.module';

@NgModule({
  declarations: [ CampaignsSearchMobileDialogComponent ],
  imports: [
    CommonModule,
    TranslateModule.forRoot(),
    MatFormFieldModule,
    NgbDropdownModule,
    MatInputModule,
    ReactiveFormsModule,
    SearchCheckboxMobileDialogModule,
  ],
  exports: [ CampaignsSearchMobileDialogComponent ],
  entryComponents: [ CampaignsSearchMobileDialogComponent ],
})
export class CampaignsSearchMobileDialogModule {
}
