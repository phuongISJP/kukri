import { NgModule } from '@angular/core';
import { ClipModule } from 'ng2-clip';
import { BaseModule, PipesModule } from '../../../../../../shared/modules';
import { MatTabsModule } from '@angular/material/tabs';
import { CreativesTabComponent } from './creatives-tab.component';

@NgModule( {
    imports: [
        BaseModule,
        PipesModule,
        ClipModule
    ],
    declarations: [CreativesTabComponent],
    exports: [CreativesTabComponent]
})

export class CreativesTabModule { }