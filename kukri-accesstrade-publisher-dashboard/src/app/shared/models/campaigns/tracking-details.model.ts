export class TrackingDetails {

    public readonly trackingCampaignId: string;
    public readonly url: string;

    public constructor( trackingCampaignId: string, url: string ) {
        this.trackingCampaignId = trackingCampaignId;
        this.url = url;
    }
}