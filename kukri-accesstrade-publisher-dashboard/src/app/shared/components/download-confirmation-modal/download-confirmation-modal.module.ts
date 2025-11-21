import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { MatDialogModule } from '@angular/material/dialog';

import { DownloadConfirmationModalComponent } from './download-confirmation-modal.component';

@NgModule({
  declarations: [
    DownloadConfirmationModalComponent
  ],
  imports: [
    CommonModule,
    TranslateModule,
    MatDialogModule
  ],
  exports: [
    DownloadConfirmationModalComponent
  ]
})
export class DownloadConfirmationModalModule { }