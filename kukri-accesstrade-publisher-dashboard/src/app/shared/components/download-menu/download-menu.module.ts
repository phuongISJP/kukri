import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OverlayModule } from '@angular/cdk/overlay';
import { TranslateModule } from '@ngx-translate/core';

import { DownloadMenuComponent } from './download-menu.component';

@NgModule({
  declarations: [
    DownloadMenuComponent
  ],
  imports: [
    CommonModule,
    OverlayModule,
    TranslateModule
  ],
  exports: [
    DownloadMenuComponent
  ]
})
export class DownloadMenuModule { }