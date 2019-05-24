import { Component } from '@angular/core';

import { AuthService, CampaignService } from '../../shared/services';
import { ActivatedAccount, TrackingDetails } from '../../shared/models';
import { env } from '../../../environments/environment';
import { publisherRegistrationCampaign } from '../../shared/constants';

@Component( {
    templateUrl: 'activate-account.component.html'
})

export class ActivateAccountComponent {
    activationCode: string = '';

    isLoading: boolean = false;
    isFailed: boolean = false;
    isActivated: boolean = false;
    trackingProtocol: string = env.trackingProtocol;

    constructor( private authService: AuthService, private campaignService: CampaignService ) {}

    activate() {
        this.isLoading = true;
        this.isFailed = false;

        this.authService.activate( this.activationCode ).subscribe(
            ( activatedAccount: ActivatedAccount ) => {
                this.isActivated = true;
                this.isLoading = false;
                this.trackPublisherRegistrationCampaign( activatedAccount );
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    trackPublisherRegistrationCampaign( activatedAccount: ActivatedAccount ) {
        this.campaignService.getConversionTrackingDetails( activatedAccount.countryCode,
                publisherRegistrationCampaign ).subscribe(
            ( trackingDetails: TrackingDetails ) => {
                if ( trackingDetails && trackingDetails.isTrackingEnabled
                    && trackingDetails.md5CampaignId && trackingDetails.url ) {
                    const atw = this.createAtw( activatedAccount.accountId, trackingDetails.md5CampaignId );
                    this.insertScript( atw, trackingDetails.url );
                }
            },
            error => { }
        );
    }

    createAtw( accountId: number, publisherRegistrationCampaignId: string ) {
        return { "mcn": publisherRegistrationCampaignId, "param": { "result_id": "1", "identifier": accountId.toString() } };
    }

    getDateTime() {
        return new Date().getTime();
    }

    insertScript( atw: Object, url: string ) {
        const __atw = window['__atw'] || [];
        __atw.push( atw );
        window['__atw'] = __atw;
        const s = document.createElement( 'script' );
        s.src = url;
        s.async = true;
        const e = document.getElementsByTagName( 'script' )[0];
        e.parentNode.insertBefore( s, e );
    }
}