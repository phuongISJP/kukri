import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material';
import { AlertsService, LocalizationService, ReferralService } from '../../services';

export interface ReferralCampaignLinkUrlsDialogData {
  publisherInvitationLinkUrl: string;
  influencerInvitationLinkUrl: string;
  isEnabledInfluencerReferral: boolean;
}

@Component({
  selector: 'app-referral-campaign-link-urls-dialog',
  templateUrl: './referral-campaign-link-urls-dialog.component.html',
  styleUrls: [ './referral-campaign-link-urls-dialog.component.scss' ]
})
export class ReferralCampaignLinkUrlsDialogComponent implements OnInit {

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: ReferralCampaignLinkUrlsDialogData,
    private readonly referralService: ReferralService,
    private readonly alertService: AlertsService,
    private readonly localizationService: LocalizationService,
  ) {
  }

  ngOnInit() {
    console.log(this.data);
  }

  onCopyReferralLink(isCopied: boolean) {
    if (isCopied) {
      this.referralService.upsertReferral().subscribe(() => {
        this.alertService.showSuccessSimple(this.localizationService.localize('Link copied'));
      }, error => {
        this.alertService.showErrorSimple(`${ this.localizationService.localize('Failed to show/copy the invitation URL') }.
          ${ this.localizationService.localize('Please try again.') }`);
      });
    }
  }
}
