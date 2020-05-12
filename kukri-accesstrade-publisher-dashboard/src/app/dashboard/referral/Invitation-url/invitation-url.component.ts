import { Component } from '@angular/core';

@Component( {
    templateUrl: 'invitation-url.component.html',
} )

export class InvitationUrlComponent {
    isLoading: boolean = false;
    alertFailSwitch: boolean;
    alertCopiedSwitch: boolean;
    invitaionLinkUrl: string;

    constructor() {
    }

    ngOnInit() {
        this.isLoading = true;
    }

    onCopy( isCopied: boolean ) {
        if ( isCopied ) {
            this.showCopiedAlert();
        } else {
            this.showFailedAlert();
        }
    }

    private showFailedAlert() {
        this.alertFailSwitch = !this.alertFailSwitch;
    }

    private showCopiedAlert() {
        this.alertCopiedSwitch = !this.alertCopiedSwitch;
    }
}