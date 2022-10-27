import {NgModule} from '@angular/core';
import {TranslateModule} from '@ngx-translate/core';
import {BonusReportComponent} from './bonus-report.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {DateRangePickerModule, MultiSelectorModule, PaginationModule, PipesModule, SingleAutocompleteModule} from '../../../shared';
import {CommonModule} from '@angular/common';
import {BonusTableModule} from './bonus-table/bonus-table.module';
import {MatDialogModule} from '@angular/material/dialog';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatRadioModule} from '@angular/material/radio';
import {MatAutocompleteModule} from '@angular/material/autocomplete';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatButtonModule, MatTabsModule} from '@angular/material';

@NgModule({
    imports: [
        MatDialogModule,
        MatSnackBarModule,
        TranslateModule,
        ReactiveFormsModule,
        PaginationModule,
        FormsModule,
        CommonModule,
        PipesModule,
        MultiSelectorModule,
        SingleAutocompleteModule,
        MatFormFieldModule,
        MatInputModule,
        DateRangePickerModule,
        MatRadioModule,
        MatAutocompleteModule,
        MatCheckboxModule,
        BonusTableModule,
        MatTabsModule,
        MatButtonModule
    ],
    declarations: [BonusReportComponent],
    exports: [BonusReportComponent],
})
export class BonusReportModule {}