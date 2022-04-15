import { NgModule } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { ClipModule } from 'ng2-clip';
import { CustomLinksTabComponent } from './custom-links-tab.component';
import { BaseModule, CreativeCustomLinksModule, SingleSelectorModule } from '../../../../../../shared/modules';

@NgModule( {
    imports: [
        BaseModule,
        ClipModule,
        CreativeCustomLinksModule,
        MatTabsModule
    ],
    declarations: [CustomLinksTabComponent],
    exports: [CustomLinksTabComponent]
})

export class CustomLinksTabModule { }