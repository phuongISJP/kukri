import {NgModule} from '@angular/core';
import {BaseModule, PopupModule} from 'src/app/shared/modules';
import {BrowserModule} from '@angular/platform-browser';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {LinkEditComponent} from './link-edit.component';
import {FormsModule} from '@angular/forms';

@NgModule({
    declarations: [LinkEditComponent],
    exports: [LinkEditComponent],
    imports: [
        BaseModule,
        BrowserModule,
        BrowserAnimationsModule,
        FormsModule,
        PopupModule
    ]
})
export class LinkEditModule {
}
