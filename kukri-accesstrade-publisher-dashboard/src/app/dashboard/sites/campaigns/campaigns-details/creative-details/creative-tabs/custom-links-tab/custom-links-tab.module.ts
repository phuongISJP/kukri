import { NgModule } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { ClipModule } from 'ng2-clip';
import { CustomLinksTabComponent } from './custom-links-tab.component';
import { BaseModule, CustomCreativeLinksModule } from '../../../../../../../shared/modules';

@NgModule( {
    imports: [
        BaseModule,
        ClipModule,
        CustomCreativeLinksModule,
        MatTabsModule
    ],
    declarations: [CustomLinksTabComponent],
    exports: [CustomLinksTabComponent]
})

export class CustomLinksTabModule { }