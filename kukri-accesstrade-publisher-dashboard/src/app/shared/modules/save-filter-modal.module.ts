import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule } from '@angular/material/dialog';
import { SaveFilterModalComponent } from '../components/save-filter-modal/save-filter-modal.component';
import {TranslateModule} from "@ngx-translate/core";

@NgModule({
  declarations: [
    SaveFilterModalComponent
  ],
    imports: [
        CommonModule,
        MatDialogModule,
        TranslateModule
    ],
  exports: [
    SaveFilterModalComponent
  ]
})
export class SaveFilterModalModule { }
