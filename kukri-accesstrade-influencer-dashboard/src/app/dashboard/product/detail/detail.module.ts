import { NgModule } from '@angular/core';
import { DetailComponent } from './detail.component';
import { BaseModule } from '../../../shared/modules';

@NgModule( {
    imports: [
        BaseModule
    ],
    declarations: [DetailComponent],
    exports: [DetailComponent]
})

export class DetailModule { }