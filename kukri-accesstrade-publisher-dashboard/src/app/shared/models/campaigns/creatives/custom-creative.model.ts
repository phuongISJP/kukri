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
    selectedOriginalCreative: Item;
    isQuickLink: boolean;
    isDisplayCreativeLinks: boolean;
    campaignName: string;
    campaignId: number;
    landingUrls: string[];

    constructor( landingUrl: string = '', imageUrl: string = '', anchorText: string = '',
        selectedOriginalCreative: Item = null, isGoogleAdsUrlsVisible: boolean = false, isQuickLink: boolean = false, isDisplayCreativeLinks: boolean = false) {
        this.landingUrl = landingUrl;
        this.imageUrl = imageUrl;
        this.anchorText = anchorText;
        this.isGoogleAdsUrlsVisible = isGoogleAdsUrlsVisible;
        this.selectedOriginalCreative = selectedOriginalCreative;
        this.isQuickLink = isQuickLink;
        this.isDisplayCreativeLinks = isDisplayCreativeLinks;
    }
}