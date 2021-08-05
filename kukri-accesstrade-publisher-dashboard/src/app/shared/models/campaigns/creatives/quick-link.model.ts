export class QuickLink {
    affiliateLink: string;
    trackingTemplate: string;
    finalUrl: string;
    isGoogleAdsUrlsVisible: boolean;

    constructor( affiliateLink: string = '',
            trackingTemplate: string = '',
            finalUrl: string = '',
            isGoogleAdsUrlsVisible: boolean = false) {
        this.affiliateLink = affiliateLink;
        this.trackingTemplate = trackingTemplate;
        this.finalUrl = finalUrl;
        this.isGoogleAdsUrlsVisible = isGoogleAdsUrlsVisible;
    }
}