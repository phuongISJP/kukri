import { NgModule } from '@angular/core';
import {
    UpsizedRewardSearchMobileDialogComponent
} from './upsized-reward-search-mobile-dialog.component';
import { MatInputModule } from '@angular/material/input';
import {
    QuickDateRangeSelectorModule,
    SingleItemSearchMobileDialogModule
} from '../../../../../../shared/modules';
import { TranslateModule } from '@ngx-translate/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';


@NgModule( {
    declarations: [UpsizedRewardSearchMobileDialogComponent],
    imports: [
        MatInputModule,
        QuickDateRangeSelectorModule,
        TranslateModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        CommonModule,
        SingleItemSearchMobileDialogModule
    ],
    exports: [UpsizedRewardSearchMobileDialogComponent],
    entryComponents: [UpsizedRewardSearchMobileDialogComponent]
} )

export class UpsizedRewardSearchMobileDialogModule {
}
