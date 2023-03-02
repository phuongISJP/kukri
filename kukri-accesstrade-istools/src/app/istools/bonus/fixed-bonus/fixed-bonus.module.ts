import {NgModule} from '@angular/core';
import {RegisterCsvModule} from './register-csv/register-csv.module';
import {FixedBonusComponent} from './fixed-bonus.component';

@NgModule({
    imports: [RegisterCsvModule],
    providers: [],
    declarations: [FixedBonusComponent],
    exports: [FixedBonusComponent]
})
export class FixedBonusModule {
}