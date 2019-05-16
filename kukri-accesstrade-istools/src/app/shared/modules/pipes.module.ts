import { NgModule } from '@angular/core';

import {
    CurrencyPipe,
    ItemNamesPipe,
    ItemValuesPipe,
    SiteStatusIconClassPipe,
    CheckboxFilterPipe,
    CheckboxNamesPipe,
    ThousandsSeparatorPipe,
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
        KeyValuePipe
    ],
    exports: [
        CurrencyPipe,
        ItemNamesPipe,
        ItemValuesPipe,
        SiteStatusIconClassPipe,
        CheckboxFilterPipe,
        CheckboxNamesPipe,
        ThousandsSeparatorPipe,
        KeyValuePipe
    ]
})

export class PipesModule { }