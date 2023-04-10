import { Component } from '@angular/core';

import { AuthService, CampaignService } from '../../shared/services';
import { ActivatedAccount, TrackingDetails } from '../../shared/models';
import { publisherRegistrationCampaign } from '../../shared/constants';
import { ActivatedRoute, Params } from '@angular/router';
import { env } from 'src/environments/environment';

@Component( {
    templateUrl: 'activate-account.component.html'
})
export class ActivateAccountComponent {
    isLoading: boolean = false;
    isActivated: boolean = false;
    countryCode: string = env.countryCode;

    constructor( private authService: AuthService, private campaignService: CampaignService, private route: ActivatedRoute ) {}

    ngOnInit() {
        this.activate();
    }

    activate() {
        this.isLoading = true;
        let activationCode: string = this.getActivateCode();
        this.authService.activate( activationCode ).subscribe(
            ( activatedAccount: ActivatedAccount ) => {
                this.isActivated = true;
                this.isLoading = false;
                this.trackPublisherRegistrationCampaignConversion( activatedAccount );
            },
            error => {
                this.isLoading = false;
            }
        );
    }

    trackPublisherRegistrationCampaignConversion( activatedAccount: ActivatedAccount ) {
        this.campaignService.getEnabledConversionTrackingDetails( activatedAccount.countryCode,
                publisherRegistrationCampaign ).subscribe(
            ( trackingDetails: TrackingDetails ) => {
                const atw = this.createAtw( activatedAccount.accountId, trackingDetails.trackingCampaignId );
                this.insertScript( atw, trackingDetails.url );
            },
            error => { }
        );
    }

    createAtw( accountId: number, trackingCampaignId: string ) {
        return { "mcn": trackingCampaignId, "param": { "result_id": "1", "identifier": accountId.toString() } };
    }

    insertScript( atw: Object, url: string ) {
        window['__atw'] = [atw];
        const s = document.createElement( 'script' );
        const scriptId = publisherRegistrationCampaign + '_cv';
        s.src = url;
        s.async = true;
        s.id = scriptId;
        const oldScript = document.getElementById( scriptId );
        if ( !oldScript ) {
            const e = document.getElementsByTagName( 'script' )[0];
            e.parentNode.insertBefore( s, e );
        }
    }
    
    getActivateCode(): string{
        return this.route.snapshot.queryParams["ActivateCode"];
    }
}