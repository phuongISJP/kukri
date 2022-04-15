import { NgModule } from '@angular/core';
import { MatStepperModule } from '@angular/material';
import { ClipModule } from 'ng2-clip';
import { BaseModule, CustomCreativeLinksModule, SingleSelectorModule } from '../../../../../../shared/modules';
import { MatTabsModule } from '@angular/material/tabs';
import { AffiliateLinksTabComponent } from './affiliate-links-tab.component';

@NgModule( {
    imports: [
        BaseModule,
        ClipModule,
        CustomCreativeLinksModule,
        MatTabsModule,
        MatStepperModule
    ],
    declarations: [AffiliateLinksTabComponent],
    exports: [AffiliateLinksTabComponent]
})

export class AffiliateLinksTabModule { }