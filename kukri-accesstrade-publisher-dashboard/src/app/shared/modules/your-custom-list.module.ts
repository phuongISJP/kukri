import { NgModule } from '@angular/core';
import { YourCustomListComponent } from '../components';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DateRangePickerModule } from './date-range-picker.module';
import { NgxLoadingModule } from 'ngx-loading';
import { TranslateModule } from '@ngx-translate/core';
import { CreativeLinksModule } from './creative-links.module';
import { PaginationModule } from "./pagination.module";
import { NgbPaginationModule } from "@ng-bootstrap/ng-bootstrap";
import {DirectivesModule} from "./directives.module";
import {AtPaginationModule} from "./at-pagination.module";


@NgModule( {
    imports: [
        CommonModule,
        FormsModule,
        DateRangePickerModule,
        NgxLoadingModule,
        TranslateModule,
        CreativeLinksModule,
        PaginationModule,
        NgbPaginationModule,
        DirectivesModule,
        AtPaginationModule
    ],
    declarations: [YourCustomListComponent],
    exports: [YourCustomListComponent],
} )
export class YourCustomListModule {

}
