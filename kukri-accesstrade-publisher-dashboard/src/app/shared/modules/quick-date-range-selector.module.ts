import { NgModule } from '@angular/core';
import { QuickDateRangeSelectorComponent } from '../components';
import { MatInputModule } from '@angular/material/input';
import {
    QuickDateRangeMobileDialogModule
} from './quick-date-range-mobile-dialog.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { BaseModule } from './index';

@NgModule({
    declarations: [QuickDateRangeSelectorComponent],
    imports: [
        MatInputModule,
        QuickDateRangeMobileDialogModule,
        ReactiveFormsModule,
        NgSelectModule,
        BaseModule,
        FormsModule
    ],
    exports: [QuickDateRangeSelectorComponent]
})
export class QuickDateRangeSelectorModule {
}
