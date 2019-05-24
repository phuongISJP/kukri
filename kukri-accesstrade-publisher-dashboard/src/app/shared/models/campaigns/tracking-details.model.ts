export class TrackingDetails {

    public constructor( isTrackingEnabled: boolean, md5CampaignId: string, url: string ) {
        this.isTrackingEnabled = isTrackingEnabled;
        this.md5CampaignId = md5CampaignId;
        this.url = url;
    }

    public isTrackingEnabled: boolean;
    public md5CampaignId: string;
    public url: string;
}