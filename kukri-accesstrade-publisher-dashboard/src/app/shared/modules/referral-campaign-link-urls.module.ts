import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslateModule } from '@ngx-translate/core';
import { AlertModule } from './alert.module';
import { PipesModule } from './pipes.module';
import {
    ReferralCampaignLinkUrlsDialogComponent
} from '../components/referral-campaign-link-urls-dialog';
import { DirectivesModule } from './directives.module';
import { MatDialogModule } from "@angular/material/dialog";

@NgModule({
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        AlertModule,
        RouterModule,
        MatTooltipModule,
        MatDialogModule,
        PipesModule,
        DirectivesModule,
        MatDialogModule,
    ],
    declarations: [ReferralCampaignLinkUrlsDialogComponent],
    exports: [ReferralCampaignLinkUrlsDialogComponent]
})

export class ReferralCampaignLinkUrlsModule {
}
