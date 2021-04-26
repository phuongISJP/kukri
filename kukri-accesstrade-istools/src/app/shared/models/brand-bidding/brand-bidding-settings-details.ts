export class BrandBiddingSettingsDetails {

    campaignId: number;
    state: string;
    keywords: string[];

    constructor( campaignId: number, state: string, brandBiddingKeywords: string[] ) {
        this.campaignId = campaignId;
        this.state = state;
        this.keywords = brandBiddingKeywords;
    }
}