import { Component, Inject } from '@angular/core';
import { AlertsService, LocalizationService, ReferralService } from '../../services';
import { Clipboard } from "@angular/cdk/clipboard";
import { MAT_DIALOG_DATA } from "@angular/material/dialog";

export interface ReferralCampaignLinkUrlsDialogData {
    publisherInvitationLinkUrl: string;
    influencerInvitationLinkUrl: string;
    isEnabledInfluencerReferral: boolean;
}

@Component( {
    selector: 'app-referral-campaign-link-urls-dialog',
    templateUrl: './referral-campaign-link-urls-dialog.component.html',
    styleUrls: ['./referral-campaign-link-urls-dialog.component.scss']
} )
export class ReferralCampaignLinkUrlsDialogComponent {

    constructor(
        @Inject( MAT_DIALOG_DATA ) public data: ReferralCampaignLinkUrlsDialogData,
        private readonly referralService: ReferralService,
        private readonly alertService: AlertsService,
        private readonly localizationService: LocalizationService,
        private readonly clipboard: Clipboard
    ) {
    }

    onCopyReferralLink( content: string ) {
        this.clipboard.copy( content );
        this.referralService.upsertReferral().subscribe( () => {
            this.alertService.showSuccess( this.localizationService.localize( 'Link copied' ) );
        } );
    }
}
