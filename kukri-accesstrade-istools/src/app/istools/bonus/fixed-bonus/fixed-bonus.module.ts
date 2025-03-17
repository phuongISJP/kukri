import { NgModule } from '@angular/core';
import { FixedBonusComponent } from './fixed-bonus.component';
import { RegisterCsvModule } from './register-csv/register-csv.module';

@NgModule({
    imports: [RegisterCsvModule],
    providers: [],
    declarations: [FixedBonusComponent],
    exports: [FixedBonusComponent]
})
export class FixedBonusModule {
}
