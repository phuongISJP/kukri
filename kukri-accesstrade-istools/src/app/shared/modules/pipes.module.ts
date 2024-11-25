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
    TruncatePipe,
    CustomDatePipe,
    CurrencyCodeNamePipe
} from '../pipes';

@NgModule( {
    declarations: [
        CurrencyPipe,
        CurrencyCodeNamePipe,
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
        CurrencyCodeNamePipe,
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
} )

export class PipesModule {
}