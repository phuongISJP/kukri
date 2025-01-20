import { NgModule } from '@angular/core';
import {
    QuickDateRangeMobileDialogComponent
} from '../components';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RadioButtonSelectorModule } from './radio-button-selector.module';
import { TranslateModule } from '@ngx-translate/core';

@NgModule( {
    declarations: [QuickDateRangeMobileDialogComponent],
    imports: [
        CommonModule,
        FormsModule,
        MatFormFieldModule,
        MatInputModule,
        RadioButtonSelectorModule,
        ReactiveFormsModule,
        TranslateModule
    ],
    exports: [QuickDateRangeMobileDialogComponent],
    entryComponents: [QuickDateRangeMobileDialogComponent]
} )
export class QuickDateRangeMobileDialogModule {
}
