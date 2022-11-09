import {NgModule} from '@angular/core';
import {RegisterCsvComponent} from './register-csv.component';
import {PopupModule, SingleUploadComponent} from '../../../../shared';
import {TranslateModule} from '@ngx-translate/core';
import {CommonModule} from '@angular/common';

@NgModule({
    imports: [
        PopupModule,
        TranslateModule,
        CommonModule,
    ],
    providers: [],
    declarations: [RegisterCsvComponent, SingleUploadComponent],
    exports: [RegisterCsvComponent]
})
export class RegisterCsvModule {
}