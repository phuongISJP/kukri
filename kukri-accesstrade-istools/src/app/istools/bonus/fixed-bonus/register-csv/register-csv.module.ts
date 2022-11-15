import {NgModule} from '@angular/core';
import {RegisterCsvComponent} from './register-csv.component';
import {PopupModule, SingleUploadModule} from '../../../../shared';
import {TranslateModule} from '@ngx-translate/core';
import {CommonModule} from '@angular/common';
import {AlertModule} from '../../../../shared/modules/alert.module';

@NgModule({
    imports: [
        PopupModule,
        TranslateModule,
        CommonModule,
        SingleUploadModule,
        AlertModule
    ],
    providers: [],
    declarations: [RegisterCsvComponent],
    exports: [RegisterCsvComponent]
})
export class RegisterCsvModule {
}