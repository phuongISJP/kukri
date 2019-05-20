import { CountryService } from '../shared/services/account-settings';
import { PublisherRegistrationCampaignDetails } from "../shared/models/sign-up/publisher-registration-campaign-details.model";

export class BaseTrackingComponent {

    constructor( protected countryService: CountryService ) {
    }

    getPublisherRegistrationCampaignDetails( countryCode: string ) {
        return new Promise(resolve => {
            this.countryService.getPublisherRegistrationCampaignDetails( countryCode ).subscribe(
                ( publisherRegistrationCampaignDetails: PublisherRegistrationCampaignDetails ) => {
                    resolve( publisherRegistrationCampaignDetails );
                }
            );
        });
    }
}
