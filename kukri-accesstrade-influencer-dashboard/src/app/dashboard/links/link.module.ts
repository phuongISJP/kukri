import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { BaseModule } from 'src/app/shared/modules';
import {LinkInfoModule} from './link-info/link-info.module';
import {LinkEditModule} from './link-edit/link-edit.module';
import {LinkComponent} from './link.component';
import {LinkAddModule} from './link-add/link-add.module';
import {LinkDetailsModule} from './link-details/link-details.module';

@NgModule({
    imports: [
        BaseModule,
        RouterModule,
        LinkInfoModule,
        LinkAddModule,
        LinkEditModule,
        LinkDetailsModule
    ],
    declarations: [LinkComponent],
    exports: [LinkComponent]
})
export class LinkModule {

}
