import { NgModule } from '@angular/core';
import { BaseModule } from '../../../../shared/modules';
import { ShowPostbackComponent } from './show-postback.component';

@NgModule( {
    imports: [
        BaseModule
    ],
    declarations: [ShowPostbackComponent],
    exports: [ShowPostbackComponent]
})

export class ShowPostbackModule { }