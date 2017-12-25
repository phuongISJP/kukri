import { NgModule } from '@angular/core';
import { AboutUsComponent } from './about-us.component';
import { BaseModule } from '../../shared/modules';

@NgModule( {
    imports: [
        BaseModule
    ],
    declarations: [AboutUsComponent],
    exports: [AboutUsComponent]
})

export class AboutUsModule { }