import { NgModule } from '@angular/core';
import { ListSiteComponent } from './list-sites.component';
import { BaseModule, PipesModule } from '../../../../shared/modules';

@NgModule( {
    imports: [
        BaseModule,
        PipesModule
    ],
    declarations: [ListSiteComponent],
    exports: [ListSiteComponent]
})

export class ListSiteModule { }