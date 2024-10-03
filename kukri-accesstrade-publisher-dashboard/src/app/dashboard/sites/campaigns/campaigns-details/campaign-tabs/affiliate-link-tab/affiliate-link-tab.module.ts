import { NgModule } from '@angular/core';
import { ClipModule } from 'ng2-clip';
import { BaseModule, PipesModule } from '../../../../../../shared/modules';
import { MatTabsModule } from '@angular/material/tabs';
import { AffiliateLinkTabComponent } from './affiliate-link-tab.component';
import { NgxLoadingModule } from "ngx-loading";

@NgModule( {
    imports: [
        BaseModule,
        PipesModule,
        ClipModule,
        NgxLoadingModule
    ],
    declarations: [AffiliateLinkTabComponent],
    exports: [AffiliateLinkTabComponent]
})

export class AffiliateLinkTabModule { }