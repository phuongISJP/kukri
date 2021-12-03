import { CityLocation } from "./";

export class BrandBiddingSettingsDetails {

    campaignId: number;
    keywords: string[];
    detectionStatus: string;
    locations: CityLocation[];

    constructor( campaignId: number, brandBiddingKeywords: string[], detectionStatus: string,
            locations: CityLocation[]) {
        this.campaignId = campaignId;
        this.keywords = brandBiddingKeywords;
        this.detectionStatus = detectionStatus;
        this.locations = locations;
    }
}