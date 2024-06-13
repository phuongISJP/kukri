import { NgModule } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { AffiliateLinksTabComponent } from './affiliate-links-tab/affiliate-links-tab.component';
import { AffiliateLinksTabModule } from './affiliate-links-tab/affiliate-links-tab.module';
import { CreativeTabsComponent } from './creative-tabs.component';
import { CustomLinksTabComponent } from './custom-links-tab/custom-links-tab.component';
import { CustomLinksTabModule } from './custom-links-tab/custom-links-tab.module';
import { BaseModule, PipesModule } from '../../../../../../shared/modules';
import {DirectivesModule} from "../../../../../../shared/modules/directives.module";

@NgModule({
    imports: [
        AffiliateLinksTabModule,
        BaseModule,
        CustomLinksTabModule,
        PipesModule,
        MatTabsModule,
        DirectivesModule
    ],
    declarations: [CreativeTabsComponent],
    exports: [CreativeTabsComponent, MatTabsModule],
    entryComponents: [
        AffiliateLinksTabComponent,
        CreativeTabsComponent,
        CustomLinksTabComponent
    ]
})

export class CreativeTabsModule { }