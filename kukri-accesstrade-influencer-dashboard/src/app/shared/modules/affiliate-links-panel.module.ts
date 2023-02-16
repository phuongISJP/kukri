import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {AffiliateLinksPanelComponent} from '../components';
import {TranslateModule} from "@ngx-translate/core";
import {AlertModule} from './alert.module';
import {ClipModule} from 'ng2-clip';
import {ToastrModule} from 'ngx-toastr';

@NgModule({
    imports: [
        CommonModule,
        TranslateModule,
        AlertModule,
        ClipModule,
        ToastrModule,
    ],
    declarations: [AffiliateLinksPanelComponent],
    exports: [AffiliateLinksPanelComponent],
})

export class AffiliateLinksPanelModule {
}
