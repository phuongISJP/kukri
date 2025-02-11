import { NgModule } from '@angular/core';
import { AffiliateLinksTabComponent } from './affiliate-links-tab.component';
import { BaseModule, CreativeLinksModule } from '../../../../../../../shared/modules';
import { MatTabsModule } from "@angular/material/tabs";
import { MatStepperModule } from "@angular/material/stepper";

@NgModule( {
    imports: [
        BaseModule,
        CreativeLinksModule,
        MatTabsModule,
        MatStepperModule
    ],
    declarations: [AffiliateLinksTabComponent],
    exports: [AffiliateLinksTabComponent]
})

export class AffiliateLinksTabModule { }
