import { CityLocation } from "./";

export class BrandBiddingSettingsDetails {

    campaignId: number;
    keywords: string[];
    detectionStatus: string;
    locations: CityLocation[];
    devices: string[];
    frequency: string;

    constructor( campaignId: number, brandBiddingKeywords: string[], detectionStatus: string,
        locations: CityLocation[], devices: string[], frequency: string ) {
        this.campaignId = campaignId;
        this.keywords = brandBiddingKeywords;
        this.detectionStatus = detectionStatus;
        this.locations = locations;
        this.devices = devices;
        this.frequency = frequency;
    }
}