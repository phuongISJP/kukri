export class BrandBiddingSettingsDetails {

    campaignId: number;
    state: string;
    brandBiddingKeywords: string[];

    constructor( campaignId: number, state: string, brandBiddingKeywords: string[] ) {
        this.campaignId = campaignId;
        this.state = state;
        this.brandBiddingKeywords = brandBiddingKeywords;
    }
}