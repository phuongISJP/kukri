import {NgModule} from '@angular/core';
import {BonusTableComponent} from './bonus-table.component';
import {TranslateModule} from '@ngx-translate/core';
import {CommonModule} from '@angular/common';
import { AtPaginationModule, PaginationModule, PopupModule } from "../../../../shared";
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {_MatMenuDirectivesModule, MatMenuModule} from '@angular/material/menu';
import {MatSelectModule} from '@angular/material';
import {FormsModule} from '@angular/forms';
import {AlertModule} from '../../../../shared/modules/alert.module';

@NgModule({
    imports: [
        TranslateModule,
        CommonModule,
        PaginationModule,
        MatCheckboxModule,
        MatIconModule,
        MatButtonModule,
        _MatMenuDirectivesModule,
        MatMenuModule,
        MatSelectModule,
        FormsModule,
        PopupModule,
        AlertModule,
        AtPaginationModule,
    ],
    declarations: [BonusTableComponent],
    exports: [BonusTableComponent],
})
export class BonusTableModule {}
