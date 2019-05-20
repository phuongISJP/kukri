export class PublisherRegistrationCampaignDetails {

    public constructor( isPublisherRegistrationCampaignEnabled: boolean, trackerDomain: string, publisherRegistrationCampaignId: string ) {
        this.isPublisherRegistrationCampaignEnabled = isPublisherRegistrationCampaignEnabled;
        this.trackerDomain = trackerDomain;
        this.publisherRegistrationCampaignId = publisherRegistrationCampaignId;
    }

    public isPublisherRegistrationCampaignEnabled: boolean;
    public trackerDomain: string;
    public publisherRegistrationCampaignId: string;
}