import { NgModule } from '@angular/core';
import { ClipModule } from 'ng2-clip';
import { BaseModule, PipesModule } from '../../../../../../shared/modules';
import { MatTabsModule } from '@angular/material/tabs';
import { DetailsTabComponent } from './details-tab.component';
import { NgxLoadingModule } from "ngx-loading";

@NgModule( {
    imports: [
        BaseModule,
        PipesModule,
        ClipModule,
        NgxLoadingModule
    ],
    declarations: [DetailsTabComponent],
    exports: [DetailsTabComponent]
})

export class DetailsTabModule { }