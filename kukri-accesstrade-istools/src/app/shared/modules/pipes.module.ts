import { NgModule } from '@angular/core';

import {
    CurrencyPipe,
    ItemNamesPipe,
    ItemValuesPipe,
    SiteStatusIconClassPipe,
    CheckboxFilterPipe,
    CheckboxNamesPipe,
    ThousandsSeparatorPipe,
    SanitizeHtmlPipe
} from '../pipes';
import { KeyValuePipe } from "../pipes/common/key-value.pipe";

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