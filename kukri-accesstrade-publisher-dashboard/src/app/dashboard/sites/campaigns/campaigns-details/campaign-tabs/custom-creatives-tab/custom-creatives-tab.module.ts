import { NgModule } from '@angular/core';
import { BaseModule, CustomCreativeLinksModule } from '../../../../../../shared/modules';
import { CustomCreativesTabComponent } from './custom-creatives-tab.component';

@NgModule( {
    imports: [
        BaseModule,
        CustomCreativeLinksModule
    ],
    declarations: [CustomCreativesTabComponent],
    exports: [CustomCreativesTabComponent]
})

export class CustomCreativesTabModule { }