import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { OverlayModule } from '@angular/cdk/overlay';
import { PortalModule } from '@angular/cdk/portal';
import { FilterTabsComponent } from '../components/filter-tabs/filter-tabs.component';

@NgModule({
  declarations: [
    FilterTabsComponent
  ],
  imports: [
    CommonModule,
    TranslateModule,
    OverlayModule,
    PortalModule
  ],
  exports: [
    FilterTabsComponent
  ]
})
export class FilterTabsModule { }
