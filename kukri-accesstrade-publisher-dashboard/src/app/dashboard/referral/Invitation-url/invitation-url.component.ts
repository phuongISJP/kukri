import { Component } from '@angular/core';
import { ReferralService, PublisherAccountService } from '../../../shared/services';
@Component( {
    templateUrl: 'invitation-url.component.html',
} )

export class InvitationUrlComponent {
    isLoading: boolean = false;
    alertFailSwitch: boolean;
    alertCopiedSwitch: boolean;
    hashedPublisherId: string;
    invitaionLinkUrl: string;

    constructor( private referralService: ReferralService,
        private publisherAccountService: PublisherAccountService
    ) {
    }

    ngOnInit() {
        this.isLoading = true;
        this.publisherAccountService.getHashedPublisherId()
            .subscribe( ( hashedPublisherId: string ) => {
                this.invitaionLinkUrl = window.location.hostname + "/#/sign-up?referral_id=" + encodeURI( hashedPublisherId );
                this.isLoading = false;
            }, error => {
                this.showFailedAlert();
                this.isLoading = false;
            } );
    }

    onCopy( isCopied: boolean ) {
        if ( isCopied ) {
            this.referralService.upsertReferral().subscribe( () => {
                this.showCopiedAlert();
            }, error => {
                this.showFailedAlert();
            } );
        } else {
            this.showFailedAlert();
        }
    }

    showFailedAlert() {
        this.alertFailSwitch = !this.alertFailSwitch;
    }

    showCopiedAlert() {
        this.alertCopiedSwitch = !this.alertCopiedSwitch;
    }
}