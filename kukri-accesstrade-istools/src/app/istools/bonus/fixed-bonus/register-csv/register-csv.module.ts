import { NgModule } from '@angular/core';
import {
    DateRangePickerService,
    PopupModule,
    SingleUploadModule
} from '../../../../shared';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { AlertModule } from '../../../../shared/modules/alert.module';
import { RegisterCsvComponent } from './register-csv.component';

@NgModule({
    imports: [
        PopupModule,
        TranslateModule,
        CommonModule,
        SingleUploadModule,
        AlertModule
    ],
    providers: [DateRangePickerService],
    declarations: [RegisterCsvComponent],
    exports: [RegisterCsvComponent]
})
export class RegisterCsvModule {
}
