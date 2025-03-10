import { NgModule } from '@angular/core';
import { SingleItemSearchMobileDialogComponent } from '../components';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { RadioButtonSelectorModule } from './radio-button-selector.module';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';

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
} )
export class SingleItemSearchMobileDialogModule { }
