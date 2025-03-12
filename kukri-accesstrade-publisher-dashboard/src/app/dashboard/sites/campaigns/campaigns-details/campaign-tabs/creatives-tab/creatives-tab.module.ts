import { NgModule } from '@angular/core';
import { BaseModule, PipesModule } from '../../../../../../shared/modules';
import { CreativesTabComponent } from './creatives-tab.component';
import { NgxLoadingModule } from "ngx-loading";

@NgModule( {
    imports: [
        BaseModule,
        PipesModule,
        NgxLoadingModule
    ],
    declarations: [CreativesTabComponent],
    exports: [CreativesTabComponent]
})

export class CreativesTabModule { }
