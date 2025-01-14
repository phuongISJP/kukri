import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule, MatInputModule, MatRadioModule } from '@angular/material';

import { TranslateModule } from '@ngx-translate/core';

import { ItemTagsModule } from './item-tags.module';
import { SearchPeriodMobileComponent } from '../components';
import { DateRangePickerModule } from './date-range-picker.module';
import { DirectivesModule } from './directives.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TranslateModule,
    MatFormFieldModule,
    MatInputModule,
    ItemTagsModule,
    MatRadioModule,
    DateRangePickerModule,
    DirectivesModule,
  ],
  providers: [],
  declarations: [ SearchPeriodMobileComponent ],
  exports: [ SearchPeriodMobileComponent ]
})

export class SearchPeriodMobileModule {
}
