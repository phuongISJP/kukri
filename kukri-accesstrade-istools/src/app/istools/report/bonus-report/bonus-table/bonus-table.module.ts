import {NgModule} from '@angular/core';
import {BonusTableComponent} from './bonus-table.component';
import {TranslateModule} from '@ngx-translate/core';
import {CommonModule} from '@angular/common';

@NgModule({
    imports: [
        TranslateModule,
        CommonModule
    ],
    declarations: [BonusTableComponent],
    exports: [BonusTableComponent],
})
export class BonusTableModule {}