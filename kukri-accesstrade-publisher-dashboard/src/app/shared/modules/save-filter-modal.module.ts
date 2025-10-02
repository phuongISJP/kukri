import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule } from '@angular/material/dialog';
import { SaveFilterModalComponent } from '../components/save-filter-modal/save-filter-modal.component';

@NgModule({
  declarations: [
    SaveFilterModalComponent
  ],
  imports: [
    CommonModule,
    MatDialogModule
  ],
  exports: [
    SaveFilterModalComponent
  ]
})
export class SaveFilterModalModule { }
