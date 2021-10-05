import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CreativesComponent } from './creatives.component';
import { RouterModule } from '@angular/router';
import { VouchersModule } from './vouchers/vouchers.module';



@NgModule({
  declarations: [CreativesComponent],
  imports: [
    CommonModule,
    RouterModule,
    VouchersModule
  ],
  exports: [CreativesComponent]
})
export class CreativesModule { }
