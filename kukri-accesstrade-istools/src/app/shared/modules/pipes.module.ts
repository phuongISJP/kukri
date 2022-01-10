import { NgModule } from '@angular/core';

import {
    CheckboxFilterPipe,
    CheckboxNamesPipe,
    CurrencyPipe,
    ItemNamesPipe,
    ItemValuesPipe,
    KeyValuePipe,
    SanitizeHtmlPipe,
    SiteStatusIconClassPipe,
    ThousandsSeparatorPipe,
    TruncatePipe
} from '../pipes';
import { CustomDatePipe } from '../pipes/common/custom-date.pipe';

@NgModule( {
    declarations: [
        CurrencyPipe,
        ItemNamesPipe,
        ItemValuesPipe,
        SiteStatusIconClassPipe,
        CheckboxFilterPipe,
        CheckboxNamesPipe,
        ThousandsSeparatorPipe,
        KeyValuePipe,
        SanitizeHtmlPipe,
        TruncatePipe,
        CustomDatePipe
    ],
    exports: [
        CurrencyPipe,
        ItemNamesPipe,
        ItemValuesPipe,
        SiteStatusIconClassPipe,
        CheckboxFilterPipe,
        CheckboxNamesPipe,
        ThousandsSeparatorPipe,
        KeyValuePipe,
        SanitizeHtmlPipe,
        TruncatePipe,
        CustomDatePipe
    ]
})

export class PipesModule { }