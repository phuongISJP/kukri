import { Component } from '@angular/core';

import { AuthService, CountryService } from '../../shared/services';
import { ActivatedAccount, PublisherRegistrationCampaignDetails } from '../../shared/models';
import { env } from '../../../environments/environment';

@Component( {
    templateUrl: 'activate-account.component.html'
})

export class ActivateAccountComponent {
    activationCode: string = '';

    isLoading: boolean = false;
    isFailed: boolean = false;
    isActivated: boolean = false;
    trackingProtocol: string = env.trackingProtocol;

    constructor( private authService: AuthService, /*private route: ActivatedRoute,*/
            private countryService: CountryService ) {}

    activate() {
        this.isLoading = true;
        this.isFailed = false;

        this.authService.activate( this.activationCode ).subscribe(
            ( activatedAccount: ActivatedAccount ) => {
                this.isFailed = false;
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
        this.countryService.getPublisherRegistrationCampaignDetails( activatedAccount.countryCode ).subscribe(
            ( trackingDetails: PublisherRegistrationCampaignDetails ) => {
                if ( trackingDetails && trackingDetails.isPublisherRegistrationCampaignEnabled
                    && trackingDetails.trackerDomain && trackingDetails.publisherRegistrationCampaignId ) {
                    let atw = this.createAtw( activatedAccount.accountId, trackingDetails.publisherRegistrationCampaignId );
                    let url = this.createTrackingUrl( trackingDetails.trackerDomain );
                    this.insertScript( atw, url );
                }
            },
            error => { }
        );
    }

    createAtw( accountId: number, publisherRegistrationCampaignId: string ) {
        return { "mcn": publisherRegistrationCampaignId, "param": { "result_id": "1", "identifier": accountId.toString() } };
    }

    createTrackingUrl(trackerDomain: string) {
        return `${this.trackingProtocol}://cv.${trackerDomain}/js/nct/cv.js?cb=${this.getDateTime()}`;
    }

    getDateTime() {
        return new Date().getTime();
    }

    insertScript( atw: Object, url: string ) {
        const __atw = window['__atw'] || [];
        __atw.push( atw );
        window['__atw'] = __atw;
        const timestamp = new Date().getTime();
        const s = document.createElement( 'script' );
        s.src = url;
        s.async = true;
        var e = document.getElementsByTagName( 'script' )[0];
        e.parentNode.insertBefore( s, e );
    }
}