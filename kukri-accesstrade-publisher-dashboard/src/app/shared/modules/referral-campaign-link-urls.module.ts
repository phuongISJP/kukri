import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialogModule } from '@angular/material';

import { TranslateModule } from '@ngx-translate/core';
import { ClipModule } from 'ng2-clip';

import { AlertModule } from './alert.module';
import { PipesModule } from './pipes.module';
import { ReferralCampaignLinkUrlsDialogComponent } from '../components/referral-campaign-link-urls-dialog';
import { DirectivesModule } from './directives.module';

@NgModule({
  imports: [
    CommonModule,
    TranslateModule.forRoot(),
    ClipModule,
    AlertModule,
    RouterModule,
    MatTooltipModule,
    MatDialogModule,
    PipesModule,
    DirectivesModule,
  ],
  declarations: [ ReferralCampaignLinkUrlsDialogComponent ],
  entryComponents: [ ReferralCampaignLinkUrlsDialogComponent ],
  exports: [ ReferralCampaignLinkUrlsDialogComponent ],
})

export class ReferralCampaignLinkUrlsModule {
}
