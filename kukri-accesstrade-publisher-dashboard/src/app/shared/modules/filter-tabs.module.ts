import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { FilterTabsComponent } from '../components/filter-tabs/filter-tabs.component';

@NgModule({
  declarations: [
    FilterTabsComponent
  ],
  imports: [
    CommonModule,
    TranslateModule
  ],
  exports: [
    FilterTabsComponent
  ]
})
export class FilterTabsModule { }
