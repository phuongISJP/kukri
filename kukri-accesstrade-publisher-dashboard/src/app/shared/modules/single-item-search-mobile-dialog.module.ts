import { NgModule } from '@angular/core';
import { SingleItemSearchMobileDialogComponent } from '../components';
import { MatInputModule } from '@angular/material';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { RadioButtonSelectorModule } from './radio-button-selector.module';
import { CommonModule } from '@angular/common';

@NgModule( {
    declarations: [SingleItemSearchMobileDialogComponent],
    imports: [
        MatInputModule,
        TranslateModule,
        FormsModule,
        RadioButtonSelectorModule,
        CommonModule

    ],
    exports: [SingleItemSearchMobileDialogComponent],
    entryComponents: [SingleItemSearchMobileDialogComponent]
} )
export class SingleItemSearchMobileDialogModule { }
