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
    ThousandsSeparatorPipe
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
        SanitizeHtmlPipe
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
        SanitizeHtmlPipe
    ]
})

export class PipesModule { }