import { NgModule } from "@angular/core";
import { BaseModule } from "../../shared/modules";
import { CampaignsModule } from "./campaigns/campaigns.module";
import { ReportsModule } from "./reports/reports.module";
import { AiOptimizerModule } from "./ai-optimizer/ai-optimizer.module";
import { CreativesModule } from "./creatives/creatives.module";
import { SmartLinkTagModule } from "./smart-link-tag/smart-link-tag.module";
import { CustomCreativeModule } from "./custom-creative/custom-creative.module";
import { SitesComponent } from "./sites.component";

@NgModule({
    imports: [
        BaseModule,
        CampaignsModule,
        ReportsModule,
        AiOptimizerModule,
        CreativesModule,
        SmartLinkTagModule,
        CustomCreativeModule
    ],
    declarations: [SitesComponent],
    exports: [SitesComponent]
})

export class SitesModule { }
