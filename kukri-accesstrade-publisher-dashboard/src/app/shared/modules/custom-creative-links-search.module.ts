import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { CustomCreativeLinksSearchComponent } from '../components';
import { SearchCheckboxModule } from './search-checkbox.module';
import { FormsModule } from '@angular/forms';
import { LoaderModule } from './loader.module';
import {DateRangePickerModule} from './date-range-picker.module';

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        SearchCheckboxModule,
        FormsModule,
        LoaderModule,
        DateRangePickerModule
    ],
    declarations: [ CustomCreativeLinksSearchComponent ],
    exports: [ CustomCreativeLinksSearchComponent ]
} )
export class CustomCreativeLinksSearchModule {
}