import { NgModule } from '@angular/core';
import { ClipModule } from 'ng2-clip';
import { BaseModule, PipesModule } from '../../../../../../shared/modules';
import { MatTabsModule } from '@angular/material/tabs';
import { BannersTabComponent } from './banners-tab.component';

@NgModule( {
    imports: [
        BaseModule,
        PipesModule,
        ClipModule
    ],
    declarations: [BannersTabComponent],
    exports: [BannersTabComponent]
})

export class BannersTabModule { }