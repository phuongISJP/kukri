import {NgModule} from '@angular/core';
import {AlertModule, BaseModule, PopupModule} from 'src/app/shared/modules';
import {BrowserModule} from '@angular/platform-browser';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {LinkAddComponent} from './link-add.component';
import {FormsModule} from '@angular/forms';

@NgModule({
    declarations: [LinkAddComponent],
    exports: [LinkAddComponent],
    imports: [
        BaseModule,
        BrowserModule,
        BrowserAnimationsModule,
        FormsModule,
        PopupModule,
        AlertModule
    ]
})
export class LinkAddModule {
}
