import { NgModule } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { CustomLinksTabComponent } from './custom-links-tab.component';
import { BaseModule, CustomCreativeLinksModule } from '../../../../../../../shared/modules';

@NgModule( {
    imports: [
        BaseModule,
        CustomCreativeLinksModule,
        MatTabsModule
    ],
    declarations: [CustomLinksTabComponent],
    exports: [CustomLinksTabComponent]
})

export class CustomLinksTabModule { }
