import { Component } from '@angular/core';

import { AuthService, CountryService, PublisherAccountService } from '../../shared/services';
import { ActivatedRoute } from '@angular/router';
import { PublisherRegistrationCampaignDetails } from '../../shared/models';
import { env } from '../../../environments/environment';

@Component( {
    templateUrl: 'activate-account.component.html'
})

export class ActivateAccountComponent {
    activationCode: string = '';

    isLoading: boolean = false;
    isFailed: boolean = false;
    isActivated: boolean = false;
    accountId: string = '';
    trackingProtocol: string = env.trackingProtocol;

    constructor( private authService: AuthService, private route: ActivatedRoute,
            private countryService: CountryService, private publisherAccountService: PublisherAccountService ) {}

    ngOnInit() {
        this.getAccountIdFromQueryParameters();
    }

    activate() {
        this.isLoading = true;
        this.isFailed = false;

        this.authService.activate( this.activationCode ).subscribe(
            ( isActivated: boolean ) => {
                this.isFailed = !isActivated;
                this.isActivated = isActivated;
                this.isLoading = false;
                this.trackPublisherRegistrationCampaign();
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    getAccountIdFromQueryParameters(): void {
        this.route.queryParams.subscribe( param => {
            if ( param[ 'accountId' ] ) {
                this.accountId = param[ 'accountId' ];
            }
        } );
    }

    trackPublisherRegistrationCampaign() {
        if ( this.accountId ) {
            this.publisherAccountService.getCountryCodeBy( this.accountId ).subscribe(
                ( countryCode: string ) => {
                    this.countryService.getPublisherRegistrationCampaignDetails( countryCode ).subscribe(
                        ( trackingDetails: PublisherRegistrationCampaignDetails ) => {
                            if ( trackingDetails && trackingDetails.isPublisherRegistrationCampaignEnabled
                                && trackingDetails.trackerDomain && trackingDetails.publisherRegistrationCampaignId ) {
                                let atw = this.createAtw( trackingDetails.publisherRegistrationCampaignId );
                                let url = this.createTrackingUrl( trackingDetails.trackerDomain );
                                this.insertScript( atw, url );
                            }
                        },
                        error => { }
                    );
                },
                error => { }
            );
        }
    }

    createAtw( publisherRegistrationCampaignId: string ) {
        return { "mcn": publisherRegistrationCampaignId, "param": { "result_id": "1", "identifier": this.accountId } };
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