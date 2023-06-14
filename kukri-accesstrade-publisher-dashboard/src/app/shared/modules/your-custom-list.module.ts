import { NgModule } from '@angular/core';
import { YourCustomListComponent } from '../components';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DateRangePickerModule } from './date-range-picker.module';
import { NgxLoadingModule } from 'ngx-loading';
import { TranslateModule } from '@ngx-translate/core';
import { CreativeLinksModule } from './creative-links.module';


@NgModule( {
    imports: [
        CommonModule,
        FormsModule,
        DateRangePickerModule,
        NgxLoadingModule,
        TranslateModule,
        CreativeLinksModule
    ],
    declarations: [YourCustomListComponent],
    exports: [YourCustomListComponent],
} )
export class YourCustomListModule {

}
