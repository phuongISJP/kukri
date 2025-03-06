import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { UpdateTotalPriceComponent } from './update-total-price.component';
import { DragDropFileUploadDirective } from '../../../shared';
import { FormsModule } from '@angular/forms';
import {AlertModule} from "../../../shared/modules/alert.module";


@NgModule({
  imports: [
    CommonModule,
    MatProgressBarModule,
    FormsModule,
    MatIconModule,
    AlertModule,
  ],
  providers: [],
  declarations: [UpdateTotalPriceComponent, DragDropFileUploadDirective],
})
export class UpdateTotalPriceModule { }
