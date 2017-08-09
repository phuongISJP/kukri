import { NgModule } from '@angular/core';
import { BaseModule } from '../../../../shared/modules';
import { ShowSiteComponent } from './show-site.component';

@NgModule( {
    imports: [
        BaseModule
    ],
    declarations: [ShowSiteComponent],
    exports: [ShowSiteComponent]
})

export class ShowSiteModule { }