import { NgModule } from '@angular/core';
import { BaseModule, PipesModule } from '../../../../../../shared/modules';
import { AffiliateLinkTabComponent } from './affiliate-link-tab.component';
import { NgxLoadingModule } from "ngx-loading";

@NgModule( {
    imports: [
        BaseModule,
        PipesModule,
        NgxLoadingModule
    ],
    declarations: [AffiliateLinkTabComponent],
    exports: [AffiliateLinkTabComponent]
})

export class AffiliateLinkTabModule { }
