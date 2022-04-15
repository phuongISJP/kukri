import { NgModule } from '@angular/core';
import { BaseModule, CreativeCustomLinksModule } from '../../../../../../shared/modules';
import { CustomCreativesTabComponent } from './custom-creatives-tab.component';

@NgModule( {
    imports: [
        BaseModule,
        CreativeCustomLinksModule
    ],
    declarations: [CustomCreativesTabComponent],
    exports: [CustomCreativesTabComponent]
})

export class CustomCreativesTabModule { }