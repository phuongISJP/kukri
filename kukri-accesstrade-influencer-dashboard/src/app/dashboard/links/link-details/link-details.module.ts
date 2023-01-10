import {NgModule} from '@angular/core';
import {AlertModule, BaseModule, PopupModule} from 'src/app/shared/modules';
import {BrowserModule} from '@angular/platform-browser';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {LinkDetailsComponent} from './link-details.component';
import {FormsModule} from '@angular/forms';

@NgModule({
    declarations: [LinkDetailsComponent],
    exports: [LinkDetailsComponent],
    imports: [
        BaseModule,
        BrowserModule,
        BrowserAnimationsModule,
        FormsModule,
        PopupModule,
        AlertModule
    ]
})
export class LinkDetailsModule {
}
