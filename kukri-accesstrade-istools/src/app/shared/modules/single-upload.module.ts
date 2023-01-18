import {NgModule} from '@angular/core';
import {SingleUploadComponent} from '../components';
import {CommonModule} from '@angular/common';
import {AlertModule} from './alert.module';

@NgModule ({
    imports: [
        CommonModule,
        AlertModule,
    ],
    declarations: [SingleUploadComponent],
    exports: [SingleUploadComponent]
})
export class SingleUploadModule {}