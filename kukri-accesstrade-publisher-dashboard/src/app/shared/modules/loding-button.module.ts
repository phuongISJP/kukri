import {NgModule} from '@angular/core';
import {LoadingButtonComponent} from '../components';
import {TranslateModule} from "@ngx-translate/core";

@NgModule({
    imports: [
        TranslateModule
    ],
    declarations: [LoadingButtonComponent],
    exports: [LoadingButtonComponent]
})
export class LoadingButtonModule {
}