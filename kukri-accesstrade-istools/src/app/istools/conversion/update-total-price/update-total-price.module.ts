import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { UpdateTotalPriceComponent } from './update-total-price.component';
import { FormsModule } from '@angular/forms';
import {AlertModule} from '../../../shared/modules/alert.module';
import { DragDropFileUploadDirectiveModule } from '../../../shared/modules/drag-drop-directive.module';


@NgModule({
  imports: [
    CommonModule,
    MatProgressBarModule,
    FormsModule,
    MatIconModule,
    AlertModule,
    DragDropFileUploadDirectiveModule
  ],
  providers: [],
  declarations: [UpdateTotalPriceComponent],
})
export class UpdateTotalPriceModule { }
