export class FeaturedCampaign {

    index: number;
    campaignId: number;
    campaignName: string = '';

    constructor( index: number, campaignId: number, campaignName: string ) {
        this.index = index;
        this.campaignId = campaignId;
        this.campaignName = campaignName;
    }
}
