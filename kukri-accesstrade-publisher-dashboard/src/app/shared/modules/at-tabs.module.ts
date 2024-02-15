import {NgModule} from '@angular/core';
import {AtTabsComponent} from '../components/at-tabs/at-tabs.component';
import {CommonModule} from "@angular/common";
import {TranslateModule} from "@ngx-translate/core";

@NgModule({
    declarations: [AtTabsComponent],
    exports: [AtTabsComponent],
    imports: [
        CommonModule,
        TranslateModule
    ]
})

export class AtTabsModule { }
