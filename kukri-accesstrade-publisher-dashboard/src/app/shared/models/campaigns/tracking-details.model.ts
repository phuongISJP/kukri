export class TrackingDetails {

    public readonly md5CampaignId: string;
    public readonly url: string;

    public constructor( md5CampaignId: string, url: string ) {
        this.md5CampaignId = md5CampaignId;
        this.url = url;
    }
}