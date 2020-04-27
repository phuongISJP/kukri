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
        TruncatePipe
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
        TruncatePipe
    ]
})

export class PipesModule { }