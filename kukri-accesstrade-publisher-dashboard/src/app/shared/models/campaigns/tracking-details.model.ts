export class TrackingDetails {

    public readonly isTrackingEnabled: boolean;
    public readonly md5CampaignId: string;
    public readonly url: string;

    public constructor( isTrackingEnabled: boolean, md5CampaignId: string, url: string ) {
        this.isTrackingEnabled = isTrackingEnabled;
        this.md5CampaignId = md5CampaignId;
        this.url = url;
    }
}