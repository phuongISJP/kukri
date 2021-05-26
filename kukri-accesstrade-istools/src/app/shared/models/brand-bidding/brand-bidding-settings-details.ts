export class BrandBiddingSettingsDetails {

    campaignId: number;
    keywords: string[];
    detectionStatus: string;

    constructor( campaignId: number, brandBiddingKeywords: string[], detectionStatus: string ) {
        this.campaignId = campaignId;
        this.keywords = brandBiddingKeywords;
        this.detectionStatus = detectionStatus;
    }
}