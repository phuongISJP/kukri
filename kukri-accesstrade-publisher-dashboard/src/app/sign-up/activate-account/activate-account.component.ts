import { Component } from '@angular/core';

import { AuthService, CampaignService } from '../../shared/services';
import { ActivatedAccount, TrackingDetails } from '../../shared/models';
import { publisherRegistrationCampaign } from '../../shared/constants';

@Component( {
    templateUrl: 'activate-account.component.html'
})

export class ActivateAccountComponent {
    activationCode: string = '';

    isLoading: boolean = false;
    isFailed: boolean = false;
    isActivated: boolean = false;

    constructor( private authService: AuthService, private campaignService: CampaignService ) {}

    activate() {
        this.isLoading = true;
        this.isFailed = false;

        this.authService.activate( this.activationCode ).subscribe(
            ( activatedAccount: ActivatedAccount ) => {
                this.isActivated = true;
                this.isLoading = false;
                this.trackPublisherRegistrationCampaignConversion( activatedAccount );
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    trackPublisherRegistrationCampaignConversion( activatedAccount: ActivatedAccount ) {
        this.campaignService.getEnabledConversionTrackingDetails( activatedAccount.countryCode,
                publisherRegistrationCampaign ).subscribe(
            ( trackingDetails: TrackingDetails ) => {
                const atw = this.createAtw( activatedAccount.accountId, trackingDetails.md5CampaignId );
                this.insertScript( atw, trackingDetails.url );
            },
            error => { }
        );
    }

    createAtw( accountId: number, publisherRegistrationCampaignId: string ) {
        return { "mcn": publisherRegistrationCampaignId, "param": { "result_id": "1", "identifier": accountId.toString() } };
    }

    insertScript( atw: Object, url: string ) {
        const __atw = window['__atw'] || [];
        __atw.push( atw );
        window['__atw'] = [__atw];
        const s = document.createElement( 'script' );
        s.src = url;
        s.async = true;
        s.id = publisherRegistrationCampaign;
        const oldScript = document.getElementById( publisherRegistrationCampaign );
        if ( oldScript ) {
            oldScript.remove();
        }
        const e = document.getElementsByTagName( 'script' )[0];
        e.parentNode.insertBefore( s, e );
    }
}