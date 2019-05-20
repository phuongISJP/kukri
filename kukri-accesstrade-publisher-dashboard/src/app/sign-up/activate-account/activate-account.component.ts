import { Component } from '@angular/core';

import { AuthService, CountryService, PublisherAccountService } from '../../shared/services';
import { ActivatedRoute } from '@angular/router';
import { BaseTrackingComponent } from '../base-tracking.component';
import { PublisherRegistrationCampaignDetails } from '../../shared/models';

@Component( {
    templateUrl: 'activate-account.component.html'
})

export class ActivateAccountComponent extends BaseTrackingComponent {
    activationCode: string = '';

    isLoading: boolean = false;
    isFailed: boolean = false;
    isActivated: boolean = false;
    accountId: string = '';
    countryCode: string = '';

    constructor( private authService: AuthService, private route: ActivatedRoute,
            countryService: CountryService, private publisherAccountService: PublisherAccountService ) {
        super( countryService );
    }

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

                const countryCode = () => this.getCountryCode();

                const publisherRegistrationCampaignDetails =
                    ( countryCode ) => this.getPublisherRegistrationCampaignDetails( countryCode );

                const trackPublisherRegistrationCampaign =
                    ( tackingDetails ) => new Promise( resolve => {
                        this.trackPublisherRegistrationCampaign( tackingDetails );
                        resolve();
                    });

                [countryCode, publisherRegistrationCampaignDetails, trackPublisherRegistrationCampaign]
                    .reduce(( promiseChain, currentTask ) => {
                        return promiseChain.then(chainResults => {
                            const inputData = chainResults && chainResults[chainResults.length -1];
                            return currentTask(inputData).then(currentResult => [ ...chainResults, currentResult ])
                        });
                    }, Promise.resolve([])).then(finalResult => {
                        this.countryCode = finalResult[0];
                    });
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

    getCountryCode() {
        return new Promise(resolve => {
            this.publisherAccountService.getCountryCodeBy( this.accountId ).subscribe(
                ( countryCode: string ) => {
                    this.isLoading = false;
                    resolve( countryCode );
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            );
        } );
    }

    trackPublisherRegistrationCampaign( tackingDetails: PublisherRegistrationCampaignDetails ) {
        if ( tackingDetails
            && tackingDetails.isPublisherRegistrationCampaignEnabled
            && tackingDetails.trackerDomain ) {
            const __atw = window['__atw'] || [];
            __atw.push({ "mcn": tackingDetails.publisherRegistrationCampaignId, "param": { "result_id": "1", "identifier": this.accountId } });
            window['__atw'] = __atw;
            const timestamp = new Date().getTime();
            const s = document.createElement('script');
            s.src = `http://cv.${tackingDetails.trackerDomain}/js/nct/cv.js?cb=${timestamp}`;
            s.async = true;
            var e = document.getElementsByTagName('script')[0];
            e.parentNode.insertBefore(s, e);
        }
    }
}