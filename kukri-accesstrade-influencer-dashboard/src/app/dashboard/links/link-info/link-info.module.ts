import {NgModule} from '@angular/core';
import {BaseModule} from 'src/app/shared/modules';
import {BrowserModule} from '@angular/platform-browser';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {LinkInfoComponent} from './link-info.component';
import {ClipModule} from 'ng2-clip';
import {LinkAddModule} from "../link-add/link-add.module";

@NgModule({
    declarations: [LinkInfoComponent],
    exports: [LinkInfoComponent],
    imports: [
        BaseModule,
        BrowserModule,
        BrowserAnimationsModule,
        ClipModule,
        LinkAddModule
    ]
})
export class LinkInfoModule {
}
