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
    invitationLinkUrl: string;

    constructor( private referralService: ReferralService,
        private publisherAccountService: PublisherAccountService
    ) {
    }

    ngOnInit() {
        this.isLoading = true;
        this.publisherAccountService.getHashedPublisherId()
            .subscribe( ( hashedPublisherId: string ) => {
                this.invitationLinkUrl = this.getCurrentUrl() + "/#/sign-up?referral_id=" + encodeURIComponent( hashedPublisherId );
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

    getCurrentUrl() {
        const port: string = window.location.port;
        return document.location.protocol + '//' + window.location.hostname + ( port ? ':' + port : port );
    }

    showFailedAlert() {
        this.alertFailSwitch = !this.alertFailSwitch;
    }

    showCopiedAlert() {
        this.alertCopiedSwitch = !this.alertCopiedSwitch;
    }
}