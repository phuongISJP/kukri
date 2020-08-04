import { Component } from '@angular/core';
import { ReferralService, PublisherAccountService, CountryService } from '../../../shared/services';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { env } from '../../../../environments/environment';
import { referralInvitationURLByCountryCode, EMPTY } from "../../../shared/constants/common";
import { Item } from "../../../shared/models/common/item.model";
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
        private publisherAccountService: PublisherAccountService, private countryService: CountryService
    ) {
    }

    ngOnInit() {
        this.isLoading = true;
        forkJoin( [this.countryService.getPublisherCountryCode(), this.publisherAccountService.getHashedPublisherId()] )
            .subscribe( data => {
                this.invitationLinkUrl = this.generateInvitationLinkUrl( data[0].toLowerCase(), encodeURIComponent( data[1] ) );
                this.isLoading = false;
            }, error => {
                this.showFailedAlert();
                this.isLoading = false;
            }
            );
    }

    generateInvitationLinkUrl( countryCode: String, encodedHashedPublisherId: string ) {
        let referralInvitationURL: string = EMPTY;
        if ( this.isProductionGlobalDashboard() ) {
            let countryReferralInvitationURL: Item = referralInvitationURLByCountryCode.find( item => item.name === countryCode );
            referralInvitationURL = countryReferralInvitationURL.value.toString();
        }
        else{
            referralInvitationURL = this.getCurrentUrl();
        }
        return referralInvitationURL + "/#/sign-up?" + this.appendParameters( countryCode, encodedHashedPublisherId );
    }

    appendParameters( countryCode: String, encodedHashedPublisherId: string ) {
        let countryParameter: string = EMPTY;
        if ( this.isCountrySelectionEnabled() ) {
            countryParameter = "country=" + countryCode.toLowerCase() + "&";
        }
        return countryParameter + "referral_id=" + encodedHashedPublisherId;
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
        return document.location.protocol + '//' + window.location.hostname + ( port ? ':' + port : '' );
    }

    showFailedAlert() {
        this.alertFailSwitch = !this.alertFailSwitch;
    }

    showCopiedAlert() {
        this.alertCopiedSwitch = !this.alertCopiedSwitch;
    }

    isCountrySelectionEnabled(): boolean {
        return env.isCountrySelectionEnabled;
    }

    isProductionGlobalDashboard(): boolean {
        return env.isProductionGlobalDashboard;
    }
}