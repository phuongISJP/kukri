import {NgModule} from '@angular/core';
import {BonusTableComponent} from './bonus-table.component';
import {TranslateModule} from '@ngx-translate/core';
import {CommonModule} from '@angular/common';
import {ModalsModule, PaginationModule} from '../../../../shared';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {_MatMenuDirectivesModule, MatMenuModule} from '@angular/material/menu';
import {MatSelectModule} from '@angular/material';
import {FormsModule} from '@angular/forms';

@NgModule({
    imports: [
        TranslateModule,
        CommonModule,
        PaginationModule,
        MatCheckboxModule,
        MatIconModule,
        ModalsModule,
        MatButtonModule,
        _MatMenuDirectivesModule,
        MatMenuModule,
        MatSelectModule,
        FormsModule
    ],
    declarations: [BonusTableComponent],
    exports: [BonusTableComponent],
})
export class BonusTableModule {}