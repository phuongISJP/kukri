import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import {MatIconModule, MatProgressBarModule} from '@angular/material';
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
