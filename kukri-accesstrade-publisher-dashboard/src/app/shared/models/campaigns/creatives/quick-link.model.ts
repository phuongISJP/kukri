export class QuickLink {
    affiliateLink: string;
    trackingTemplate: string;
    finalUrl: string;
    isShownGoogleAdsUrls: boolean;

    constructor( affiliateLink: string = '',
            trackingTemplate: string = '',
            finalUrl: string = '',
            isShownGoogleAdsUrls: boolean = false) {
        this.affiliateLink = affiliateLink;
        this.trackingTemplate = trackingTemplate;
        this.finalUrl = finalUrl;
        this.isShownGoogleAdsUrls = isShownGoogleAdsUrls;
    }
}