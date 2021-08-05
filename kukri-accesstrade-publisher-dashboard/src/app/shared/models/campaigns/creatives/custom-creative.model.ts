import { Item } from '../../common';

export class CustomCreative {
    id: number;
    name: string;
    landingUrl: string;
    imageUrl: string;
    anchorText: string;
    preview: string;
    affiliateLink: string;
    textLink: string;
    imageLink: string;
    subIds: Item[] = [];
    trackingTemplate: string;
    finalUrl: string;
    isGoogleAdsUrlsVisible: boolean;

    constructor( landingUrl: string = '', imageUrl: string = '', anchorText: string = '',
            isGoogleAdsUrlsVisible: boolean = false) {
        this.landingUrl = landingUrl;
        this.imageUrl = imageUrl;
        this.anchorText = anchorText;
        this.isGoogleAdsUrlsVisible = isGoogleAdsUrlsVisible;
    }
}