export class FeaturedCampaign {

    order: number;
    campaignId: number;
    campaignName: string = '';

    constructor( order: number, campaignId: number, campaignName: string ) {
        this.order = order;
        this.campaignId = campaignId;
        this.campaignName = campaignName;
    }
}
