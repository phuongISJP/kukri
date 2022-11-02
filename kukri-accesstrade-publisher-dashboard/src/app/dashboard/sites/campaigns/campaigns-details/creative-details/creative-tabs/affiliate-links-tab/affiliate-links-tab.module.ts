import { NgModule } from '@angular/core';
import { MatTabsModule, MatStepperModule } from '@angular/material';
import { ClipModule } from 'ng2-clip';
import { AffiliateLinksTabComponent } from './affiliate-links-tab.component';
import { BaseModule, CreativeLinksModule } from '../../../../../../../shared/modules';

@NgModule( {
    imports: [
        BaseModule,
        ClipModule,
        CreativeLinksModule,
        MatTabsModule,
        MatStepperModule
    ],
    declarations: [AffiliateLinksTabComponent],
    exports: [AffiliateLinksTabComponent]
})

export class AffiliateLinksTabModule { }