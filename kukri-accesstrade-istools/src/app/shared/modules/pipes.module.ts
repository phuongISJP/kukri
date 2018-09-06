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

@NgModule( {
    declarations: [
        CurrencyPipe,
        ItemNamesPipe,
        ItemValuesPipe,
        SiteStatusIconClassPipe,
        CheckboxFilterPipe,
        CheckboxNamesPipe,
        ThousandsSeparatorPipe],
    exports: [
        CurrencyPipe,
        ItemNamesPipe,
        ItemValuesPipe,
        SiteStatusIconClassPipe,
        CheckboxFilterPipe,
        CheckboxNamesPipe,
        ThousandsSeparatorPipe]
})

export class PipesModule { }