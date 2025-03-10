import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TranslateModule } from '@ngx-translate/core';

import { ItemTagsModule } from './item-tags.module';
import { SearchPeriodMobileComponent } from '../components';
import { DateRangePickerModule } from './date-range-picker.module';
import { DirectivesModule } from './directives.module';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatRadioModule } from "@angular/material/radio";
import { CustomDateRangePickerDirective, DateRangePickerDirective } from '../directives/daterangepicker';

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
        DateRangePickerDirective,
        CustomDateRangePickerDirective,
    ],
  providers: [],
  declarations: [ SearchPeriodMobileComponent ],
  exports: [ SearchPeriodMobileComponent ]
})

export class SearchPeriodMobileModule {
}
